import { STATUS_LABELS } from '@/data/teamData';
import {
  formatTimeHoChiMinh,
  getHoChiMinhCurrentYear,
  toHoChiMinhDateKey,
} from '@/lib/dateUtils';
import type { MemberId, Task, TaskHistoryEntry, TeamMember } from '@/types/task';

export type HeatmapLevel = 0 | 1 | 2 | 3 | 4;

export interface CompletedTaskItem {
  task: Task;
  completedAt: string;
  completedTimeLabel: string;
  completedDateKey: string;
  completedById: MemberId | null;
  completedByName: string | null;
}

export interface OtherActivityItem {
  id: string;
  task: Task;
  actorId: MemberId;
  actorName: string;
  action: string;
  timestamp: string;
  timeLabel: string;
  kind: 'history' | 'comment';
}

export interface HeatmapDayCell {
  dateKey: string;
  year: number;
  month: number;
  dayOfMonth: number;
  inSelectedYear: boolean;
  completedCount: number;
  level: HeatmapLevel;
  completedTasks: CompletedTaskItem[];
  otherActivities: OtherActivityItem[];
}

export interface HeatmapWeekColumn {
  weekIndex: number;
  weekStartKey: string;
  days: HeatmapDayCell[];
}

export interface HeatmapMonthLabel {
  month: number;
  label: string;
  weekIndex: number;
}

export interface TeamActivitySummary {
  year: number;
  memberFilter: MemberId | 'all';
  totalCompleted: number;
  activeDaysCount: number;
  peakDay: { dateKey: string; count: number } | null;
  unattributedDoneCount: number;
  unattributedDoneTasks: CompletedTaskItem[];
  weeks: HeatmapWeekColumn[];
  monthLabels: HeatmapMonthLabel[];
  daysByKey: Record<string, HeatmapDayCell>;
}

export function getHeatmapLevel(count: number): HeatmapLevel {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  if (count === 3) return 3;
  return 4;
}

function isCompletionHistoryEntry(entry: TaskHistoryEntry): boolean {
  if (Array.isArray(entry.changes)) {
    const movedToDone = entry.changes.some(
      (change) =>
        change.field === 'status' &&
        (change.newValue === STATUS_LABELS.done ||
          change.newValue === 'Hoàn thành' ||
          change.newValue === 'done'),
    );
    if (movedToDone) return true;
  }
  return /(sang\s+Hoàn thành|Hoàn thành công việc)/i.test(entry.action || '');
}

function formatMemberLabel(
  memberId: MemberId,
  membersById: Map<MemberId, TeamMember>,
  fallbackName?: string,
): string {
  const member = membersById.get(memberId);
  if (!member) return fallbackName || memberId;
  return member.isActive ? member.name : `${member.name} (đã rời)`;
}

/**
 * Resolves the actor who actually transitioned the task to `done`.
 * Priority:
 * 1. Explicit `task.completedById` if present.
 * 2. Matching completion entry in `task.history` (equivalent to `task_activity`)
 *    closest to `task.completedAt`.
 * Never infers completer from current `assigneeIds` or `createdById`.
 */
export function resolveTaskCompleter(
  task: Task,
  membersById: Map<MemberId, TeamMember>,
): {
  actorId: MemberId | null;
  actorName: string | null;
  matchedHistoryEntryId: string | null;
} {
  const completionEntries = (task.history ?? []).filter(
    (entry) => Boolean(entry.actorId) && isCompletionHistoryEntry(entry),
  );

  const completedMs = task.completedAt ? new Date(task.completedAt).getTime() : NaN;
  let bestEntry: TaskHistoryEntry | null = null;

  if (completionEntries.length > 0) {
    bestEntry = [...completionEntries].sort((a, b) => {
      const aMs = new Date(a.timestamp).getTime();
      const bMs = new Date(b.timestamp).getTime();
      if (Number.isFinite(completedMs) && Number.isFinite(aMs) && Number.isFinite(bMs)) {
        const aDiff = Math.abs(aMs - completedMs);
        const bDiff = Math.abs(bMs - completedMs);
        if (aDiff !== bDiff) return aDiff - bDiff;
      }
      return (Number.isFinite(bMs) ? bMs : 0) - (Number.isFinite(aMs) ? aMs : 0);
    })[0];
  }

  if (task.completedById) {
    return {
      actorId: task.completedById,
      actorName: formatMemberLabel(
        task.completedById,
        membersById,
        bestEntry?.actorId === task.completedById ? bestEntry.actorName : undefined,
      ),
      matchedHistoryEntryId:
        bestEntry?.actorId === task.completedById ? bestEntry.id : null,
    };
  }

  if (bestEntry?.actorId) {
    return {
      actorId: bestEntry.actorId,
      actorName: formatMemberLabel(bestEntry.actorId, membersById, bestEntry.actorName),
      matchedHistoryEntryId: bestEntry.id,
    };
  }

  return {
    actorId: null,
    actorName: null,
    matchedHistoryEntryId: null,
  };
}

function formatUtcDateKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getAvailableActivityYears(
  tasks: Task[],
  currentYear = getHoChiMinhCurrentYear(),
): number[] {
  const years = new Set<number>([currentYear, currentYear - 1, currentYear - 2]);

  for (const task of tasks) {
    const completedKey = toHoChiMinhDateKey(task.completedAt);
    if (completedKey) years.add(Number(completedKey.slice(0, 4)));
    const createdKey = toHoChiMinhDateKey(task.createdAt);
    if (createdKey) years.add(Number(createdKey.slice(0, 4)));
    for (const entry of task.history ?? []) {
      const entryKey = toHoChiMinhDateKey(entry.timestamp);
      if (entryKey) years.add(Number(entryKey.slice(0, 4)));
    }
  }

  return Array.from(years)
    .filter((y) => Number.isInteger(y) && y >= 2000 && y <= 2100)
    .sort((a, b) => b - a);
}

/**
 * Builds the Monday-start calendar heatmap grid and synchronized summary metrics
 * for a given year and member filter using Asia/Ho_Chi_Minh timezone.
 */
export function buildTeamActivitySummary(
  tasks: Task[],
  members: TeamMember[],
  year: number,
  memberFilter: MemberId | 'all',
): TeamActivitySummary {
  const membersById = new Map<MemberId, TeamMember>(
    members.map((member) => [member.id, member]),
  );

  // Deduplicate tasks by id to avoid double counting
  const uniqueTasks: Task[] = [];
  const seenTaskIds = new Set<string>();
  for (const task of tasks) {
    if (!task?.id || seenTaskIds.has(task.id)) continue;
    seenTaskIds.add(task.id);
    uniqueTasks.push(task);
  }

  const completedByDate = new Map<string, CompletedTaskItem[]>();
  const otherActivitiesByDate = new Map<string, OtherActivityItem[]>();
  const unattributedDoneTasks: CompletedTaskItem[] = [];
  const yearPrefix = `${year}-`;

  for (const task of uniqueTasks) {
    let matchedCompletionHistoryId: string | null = null;

    if (task.status === 'done' && task.completedAt) {
      const completedDateKey = toHoChiMinhDateKey(task.completedAt);
      if (completedDateKey && completedDateKey.startsWith(yearPrefix)) {
        const completer = resolveTaskCompleter(task, membersById);
        matchedCompletionHistoryId = completer.matchedHistoryEntryId;

        const completedItem: CompletedTaskItem = {
          task,
          completedAt: task.completedAt,
          completedTimeLabel: formatTimeHoChiMinh(task.completedAt),
          completedDateKey,
          completedById: completer.actorId,
          completedByName: completer.actorName,
        };

        if (!completer.actorId) {
          unattributedDoneTasks.push(completedItem);
        }

        const matchesFilter =
          memberFilter === 'all' || completer.actorId === memberFilter;

        if (matchesFilter) {
          const list = completedByDate.get(completedDateKey) ?? [];
          list.push(completedItem);
          completedByDate.set(completedDateKey, list);
        }
      }
    }

    // Collect other activities (never counted in heatmap totals/colors)
    const commentHistoryTimestamps: number[] = [];
    for (const entry of task.history ?? []) {
      if (entry.id === matchedCompletionHistoryId) continue;
      if (memberFilter !== 'all' && entry.actorId !== memberFilter) continue;
      const dateKey = toHoChiMinhDateKey(entry.timestamp);
      if (!dateKey || !dateKey.startsWith(yearPrefix)) continue;

      if ((entry.action || '').toLowerCase().includes('bình luận')) {
        const ms = new Date(entry.timestamp).getTime();
        if (Number.isFinite(ms)) commentHistoryTimestamps.push(ms);
      }

      const list = otherActivitiesByDate.get(dateKey) ?? [];
      list.push({
        id: `his-${task.id}-${entry.id}`,
        task,
        actorId: entry.actorId,
        actorName: formatMemberLabel(entry.actorId, membersById, entry.actorName),
        action: entry.action,
        timestamp: entry.timestamp,
        timeLabel: formatTimeHoChiMinh(entry.timestamp),
        kind: 'history',
      });
      otherActivitiesByDate.set(dateKey, list);
    }

    for (const comment of task.comments ?? []) {
      if (memberFilter !== 'all' && comment.authorId !== memberFilter) continue;
      const dateKey = toHoChiMinhDateKey(comment.createdAt);
      if (!dateKey || !dateKey.startsWith(yearPrefix)) continue;

      const cmtMs = new Date(comment.createdAt).getTime();
      const alreadyLoggedInHistory =
        Number.isFinite(cmtMs) &&
        commentHistoryTimestamps.some((ts) => Math.abs(ts - cmtMs) <= 5000);
      if (alreadyLoggedInHistory) continue;

      const list = otherActivitiesByDate.get(dateKey) ?? [];
      list.push({
        id: `cmt-${task.id}-${comment.id}`,
        task,
        actorId: comment.authorId,
        actorName: formatMemberLabel(comment.authorId, membersById, comment.authorName),
        action: `Bình luận: "${comment.content}"`,
        timestamp: comment.createdAt,
        timeLabel: formatTimeHoChiMinh(comment.createdAt),
        kind: 'comment',
      });
      otherActivitiesByDate.set(dateKey, list);
    }
  }

  // Build Monday-start calendar grid covering all days of `year`
  const jan1 = new Date(Date.UTC(year, 0, 1));
  const dec31 = new Date(Date.UTC(year, 11, 31));
  const jan1RowIndex = (jan1.getUTCDay() + 6) % 7; // Mon=0 .. Sun=6
  const dec31RowIndex = (dec31.getUTCDay() + 6) % 7;

  const gridStart = new Date(Date.UTC(year, 0, 1 - jan1RowIndex));
  const gridEnd = new Date(Date.UTC(year, 11, 31 + (6 - dec31RowIndex)));

  const weeks: HeatmapWeekColumn[] = [];
  const monthLabels: HeatmapMonthLabel[] = [];
  const daysByKey: Record<string, HeatmapDayCell> = {};

  let totalCompleted = 0;
  let activeDaysCount = 0;
  let peakDay: { dateKey: string; count: number } | null = null;

  let cursor = new Date(gridStart);
  let weekIndex = 0;

  while (cursor.getTime() <= gridEnd.getTime()) {
    const days: HeatmapDayCell[] = [];
    const weekStartKey = formatUtcDateKey(cursor);

    for (let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek += 1) {
      const cellYear = cursor.getUTCFullYear();
      const cellMonth = cursor.getUTCMonth() + 1;
      const cellDay = cursor.getUTCDate();
      const dateKey = formatUtcDateKey(cursor);
      const inSelectedYear = cellYear === year;

      if (inSelectedYear && cellDay === 1) {
        monthLabels.push({
          month: cellMonth,
          label: `Th${cellMonth}`,
          weekIndex,
        });
      }

      const dayCompleted = inSelectedYear
        ? [...(completedByDate.get(dateKey) ?? [])].sort(
            (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
          )
        : [];
      const dayOthers = inSelectedYear
        ? [...(otherActivitiesByDate.get(dateKey) ?? [])].sort(
            (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
          )
        : [];

      const completedCount = inSelectedYear ? dayCompleted.length : 0;
      const level: HeatmapLevel = inSelectedYear ? getHeatmapLevel(completedCount) : 0;

      if (inSelectedYear && completedCount > 0) {
        totalCompleted += completedCount;
        activeDaysCount += 1;
        if (
          !peakDay ||
          completedCount > peakDay.count ||
          (completedCount === peakDay.count && dateKey > peakDay.dateKey)
        ) {
          peakDay = { dateKey, count: completedCount };
        }
      }

      const cell: HeatmapDayCell = {
        dateKey,
        year: cellYear,
        month: cellMonth,
        dayOfMonth: cellDay,
        inSelectedYear,
        completedCount,
        level,
        completedTasks: dayCompleted,
        otherActivities: dayOthers,
      };

      if (inSelectedYear) {
        daysByKey[dateKey] = cell;
      }

      days.push(cell);
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }

    weeks.push({
      weekIndex,
      weekStartKey,
      days,
    });
    weekIndex += 1;
  }

  return {
    year,
    memberFilter,
    totalCompleted,
    activeDaysCount,
    peakDay,
    unattributedDoneCount: unattributedDoneTasks.length,
    unattributedDoneTasks,
    weeks,
    monthLabels,
    daysByKey,
  };
}
