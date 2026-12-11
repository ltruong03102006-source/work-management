import {
  formatDateVi,
  getLocalDateString,
  isDueToday,
  isOverdue,
} from '@/lib/dateUtils';
import type { MemberId, Task, TeamMember } from '@/types/task';

export type DateRangePreset = '7d' | '30d' | 'this_month' | 'this_year' | 'custom';

export interface DateRangeBounds {
  startDate: string; // YYYY-MM-DD (local)
  endDate: string;   // YYYY-MM-DD (local)
  label: string;
}

export interface DashboardKpis {
  openCount: number;
  inProgressCount: number;
  completedInRange: number;
  dueTodayCount: number;
  overdueCount: number;
  waitingCount: number;
  unassignedCount: number;
}

export interface StatusByMemberDatum {
  key: string;
  memberId: MemberId | 'unassigned';
  name: string;
  todo: number;
  in_progress: number;
  waiting: number;
  done: number;
  openTotal: number;
}

export interface CompletionTrendDatum {
  bucketKey: string; // YYYY-MM-DD
  label: string;     // dd/MM or Tuần dd/MM
  completed: number;
  created: number;
  totalTasks: number;
  completedTasks: Task[];
  createdTasks: Task[];
  tasksUpToDate: Task[];
}

export interface StatusBreakdownSummary {
  todo: number;
  in_progress: number;
  waiting: number;
  done: number;
  unassigned: number;
}

export interface MemberWorkloadDatum {
  memberId: MemberId;
  name: string;
  onTrack: number;
  overdue: number;
  totalOpen: number;
}

export interface UpcomingDeadlineDatum {
  key: string;
  dateStr: string | null; // null for overdue aggregate bar
  label: string;
  count: number;
  kind: 'overdue' | 'today' | 'busy' | 'normal';
  titles: string[];
}

export interface MemberCompletionDailyDatum {
  dateKey: string; // YYYY-MM-DD
  label: string;   // dd/MM
  teamTotal: number;
  titles: string[];
  titlesByMember: Record<string, string[]>;
  [memberCountKey: string]: number | string | string[] | Record<string, string[]>;
}

const HCM_DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Ho_Chi_Minh',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function getHoChiMinhDateString(offsetDays = 0, baseDate = new Date()): string {
  const baseStr = HCM_DATE_FORMATTER.format(baseDate);
  if (offsetDays === 0) return baseStr;
  const [y, m, d] = baseStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  return dt.toISOString().slice(0, 10);
}

export function resolveDateRangeBounds(
  preset: DateRangePreset,
  customStart: string,
  customEnd: string,
  baseDate = new Date(),
): DateRangeBounds {
  const today = getHoChiMinhDateString(0, baseDate);

  if (preset === '7d') {
    const startDate = getHoChiMinhDateString(-6, baseDate);
    return {
      startDate,
      endDate: today,
      label: `7 ngày (${formatDateVi(startDate)} – ${formatDateVi(today)})`,
    };
  }

  if (preset === '30d') {
    const startDate = getHoChiMinhDateString(-29, baseDate);
    return {
      startDate,
      endDate: today,
      label: `30 ngày (${formatDateVi(startDate)} – ${formatDateVi(today)})`,
    };
  }

  if (preset === 'this_month') {
    const startDate = `${today.slice(0, 7)}-01`;
    return {
      startDate,
      endDate: today,
      label: `Tháng này (${formatDateVi(startDate)} – ${formatDateVi(today)})`,
    };
  }

  if (preset === 'this_year') {
    const startDate = `${today.slice(0, 4)}-01-01`;
    return {
      startDate,
      endDate: today,
      label: `Năm nay (${formatDateVi(startDate)} – ${formatDateVi(today)})`,
    };
  }

  // custom
  const startDate = customStart || getHoChiMinhDateString(-6, baseDate);
  const endDate = customEnd || today;
  const [normalizedStart, normalizedEnd] =
    startDate <= endDate ? [startDate, endDate] : [endDate, startDate];

  return {
    startDate: normalizedStart,
    endDate: normalizedEnd,
    label: `${formatDateVi(normalizedStart)} – ${formatDateVi(normalizedEnd)}`,
  };
}

export function toLocalDateKey(isoStr: string | null | undefined): string | null {
  if (!isoStr) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return isoStr;
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return null;
  return HCM_DATE_FORMATTER.format(date);
}

export function isDateKeyInRange(
  dateKey: string | null,
  bounds: DateRangeBounds,
): boolean {
  if (!dateKey) return false;
  return dateKey >= bounds.startDate && dateKey <= bounds.endDate;
}

export function filterTasksByMemberSelection(
  tasks: Task[],
  memberFilter: MemberId | 'all' | 'unassigned',
): Task[] {
  if (memberFilter === 'all') return tasks;
  if (memberFilter === 'unassigned') {
    return tasks.filter((task) => task.assigneeIds.length === 0);
  }
  return tasks.filter((task) => task.assigneeIds.includes(memberFilter));
}

export function computeDashboardKpis(
  tasks: Task[],
  bounds: DateRangeBounds,
  todayStr = getHoChiMinhDateString(),
): DashboardKpis {
  let openCount = 0;
  let inProgressCount = 0;
  let completedInRange = 0;
  let dueTodayCount = 0;
  let overdueCount = 0;
  let waitingCount = 0;
  let unassignedCount = 0;

  for (const task of tasks) {
    const isDone = task.status === 'done';
    if (!isDone) {
      openCount += 1;
      if (task.assigneeIds.length === 0) unassignedCount += 1;
    }
    if (task.status === 'in_progress') inProgressCount += 1;
    if (task.status === 'waiting') waitingCount += 1;
    if (isDueToday(task, todayStr)) dueTodayCount += 1;
    if (isOverdue(task, todayStr)) overdueCount += 1;
    if (isDone) {
      const completedKey = toLocalDateKey(task.completedAt);
      if (isDateKeyInRange(completedKey, bounds)) {
        completedInRange += 1;
      }
    }
  }

  return {
    openCount,
    inProgressCount,
    completedInRange,
    dueTodayCount,
    overdueCount,
    waitingCount,
    unassignedCount,
  };
}

export function buildStatusByMemberData(
  tasks: Task[],
  activeMembers: TeamMember[],
  memberFilter: MemberId | 'all' | 'unassigned',
  bounds: DateRangeBounds,
): StatusByMemberDatum[] {
  const targetMembers =
    memberFilter === 'all'
      ? activeMembers
      : memberFilter === 'unassigned'
        ? []
        : activeMembers.filter((m) => m.id === memberFilter);

  const rows: StatusByMemberDatum[] = targetMembers.map((member) => {
    const memberTasks = tasks.filter((t) => t.assigneeIds.includes(member.id));
    const todo = memberTasks.filter((t) => t.status === 'todo').length;
    const in_progress = memberTasks.filter((t) => t.status === 'in_progress').length;
    const waiting = memberTasks.filter((t) => t.status === 'waiting').length;
    const done = memberTasks.filter(
      (t) =>
        t.status === 'done' &&
        isDateKeyInRange(toLocalDateKey(t.completedAt), bounds),
    ).length;

    return {
      key: member.id,
      memberId: member.id,
      name: member.name,
      todo,
      in_progress,
      waiting,
      done,
      openTotal: todo + in_progress + waiting,
    };
  });

  const unassignedTasks = tasks.filter((t) => t.assigneeIds.length === 0);
  if (
    memberFilter === 'unassigned' ||
    (memberFilter === 'all' && unassignedTasks.length > 0)
  ) {
    const todo = unassignedTasks.filter((t) => t.status === 'todo').length;
    const in_progress = unassignedTasks.filter((t) => t.status === 'in_progress').length;
    const waiting = unassignedTasks.filter((t) => t.status === 'waiting').length;
    const done = unassignedTasks.filter(
      (t) =>
        t.status === 'done' &&
        isDateKeyInRange(toLocalDateKey(t.completedAt), bounds),
    ).length;

    rows.push({
      key: 'unassigned',
      memberId: 'unassigned',
      name: 'Chưa giao',
      todo,
      in_progress,
      waiting,
      done,
      openTotal: todo + in_progress + waiting,
    });
  }

  return rows;
}

function getMondayKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const day = dt.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  dt.setDate(dt.getDate() + diffToMonday);
  return getLocalDateString(0, dt);
}

function countRangeDays(bounds: DateRangeBounds): number {
  const [sy, sm, sd] = bounds.startDate.split('-').map(Number);
  const [ey, em, ed] = bounds.endDate.split('-').map(Number);
  const start = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function buildStatusBreakdown(tasks: Task[]): StatusBreakdownSummary {
  let todo = 0;
  let in_progress = 0;
  let waiting = 0;
  let done = 0;
  let unassigned = 0;

  for (const task of tasks) {
    if (task.status === 'todo') todo += 1;
    else if (task.status === 'in_progress') in_progress += 1;
    else if (task.status === 'waiting') waiting += 1;
    else if (task.status === 'done') done += 1;

    if (task.status !== 'done' && task.assigneeIds.length === 0) {
      unassigned += 1;
    }
  }

  return { todo, in_progress, waiting, done, unassigned };
}

/**
 * Builds completion + creation trend strictly from actual `completedAt` and `createdAt`
 * events within `bounds` (Asia/Ho_Chi_Minh). Does NOT synthesize empty points.
 */
export function buildCompletionTrendData(
  tasks: Task[],
  bounds: DateRangeBounds,
): { points: CompletionTrendDatum[]; granularity: 'day' | 'week' } {
  const totalDays = countRangeDays(bounds);
  const granularity: 'day' | 'week' = totalDays > 45 ? 'week' : 'day';
  const buckets = new Map<
    string,
    { completedTasks: Task[]; createdTasks: Task[] }
  >();

  const pushTask = (
    dateKey: string | null,
    field: 'completedTasks' | 'createdTasks',
    task: Task,
  ) => {
    if (!isDateKeyInRange(dateKey, bounds) || !dateKey) return;
    const bucketKey = granularity === 'week' ? getMondayKey(dateKey) : dateKey;
    const prev = buckets.get(bucketKey) ?? { completedTasks: [], createdTasks: [] };
    prev[field].push(task);
    buckets.set(bucketKey, prev);
  };

  for (const task of tasks) {
    pushTask(toLocalDateKey(task.createdAt), 'createdTasks', task);
    if (task.status === 'done') {
      pushTask(toLocalDateKey(task.completedAt), 'completedTasks', task);
    }
  }

  const addDaysYmd = (ymd: string, delta: number): string => {
    const [y, m, d] = ymd.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + delta));
    const yy = dt.getUTCFullYear();
    const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(dt.getUTCDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  };

  const points: CompletionTrendDatum[] = Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([bucketKey, entry]) => {
      const ddMm = formatDateVi(bucketKey).slice(0, 5);
      const rawBucketEnd = granularity === 'week' ? addDaysYmd(bucketKey, 6) : bucketKey;
      const bucketEndKey =
        rawBucketEnd > bounds.endDate ? bounds.endDate : rawBucketEnd;

      const tasksUpToDate = tasks.filter((task) => {
        const createdKey = toLocalDateKey(task.createdAt);
        return Boolean(createdKey && createdKey <= bucketEndKey);
      });

      return {
        bucketKey,
        label: granularity === 'week' ? `Tuần ${ddMm}` : ddMm,
        completed: entry.completedTasks.length,
        created: entry.createdTasks.length,
        totalTasks: tasksUpToDate.length,
        completedTasks: entry.completedTasks,
        createdTasks: entry.createdTasks,
        tasksUpToDate,
      };
    });

  return { points, granularity };
}

export function buildMemberWorkloadData(
  tasks: Task[],
  activeMembers: TeamMember[],
  memberFilter: MemberId | 'all' | 'unassigned',
  todayStr = getLocalDateString(),
): { rows: MemberWorkloadDatum[]; unassignedOpenCount: number } {
  const targetMembers =
    memberFilter === 'all'
      ? activeMembers
      : memberFilter === 'unassigned'
        ? []
        : activeMembers.filter((m) => m.id === memberFilter);

  const rows: MemberWorkloadDatum[] = targetMembers.map((member) => {
    const openTasks = tasks.filter(
      (t) => t.status !== 'done' && t.assigneeIds.includes(member.id),
    );
    let overdue = 0;
    let onTrack = 0;
    for (const task of openTasks) {
      if (isOverdue(task, todayStr)) overdue += 1;
      else onTrack += 1;
    }
    return {
      memberId: member.id,
      name: member.name,
      onTrack,
      overdue,
      totalOpen: openTasks.length,
    };
  });

  const unassignedOpenCount = tasks.filter(
    (t) => t.status !== 'done' && t.assigneeIds.length === 0,
  ).length;

  return { rows, unassignedOpenCount };
}

/**
 * Builds upcoming deadline bars for the next `horizonDays` (7 or 14) days,
 * plus an explicit highlighted `Quá hạn` bar when overdue tasks exist.
 * Only includes days that actually have due tasks (no synthetic empty bars).
 */
export function buildUpcomingDeadlinesData(
  tasks: Task[],
  horizonDays: 7 | 14,
  baseDate = new Date(),
): UpcomingDeadlineDatum[] {
  const todayStr = getLocalDateString(0, baseDate);
  const horizonEndStr = getLocalDateString(horizonDays - 1, baseDate);

  const overdueTasks: Task[] = [];
  const byDate = new Map<string, Task[]>();

  for (const task of tasks) {
    if (task.status === 'done' || !task.dueDate) continue;
    if (task.dueDate < todayStr) {
      overdueTasks.push(task);
    } else if (task.dueDate >= todayStr && task.dueDate <= horizonEndStr) {
      const list = byDate.get(task.dueDate) ?? [];
      list.push(task);
      byDate.set(task.dueDate, list);
    }
  }

  const bars: UpcomingDeadlineDatum[] = [];
  if (overdueTasks.length > 0) {
    bars.push({
      key: 'overdue',
      dateStr: null,
      label: 'Quá hạn',
      count: overdueTasks.length,
      kind: 'overdue',
      titles: overdueTasks.map((t) => t.title),
    });
  }

  const sortedDates = Array.from(byDate.keys()).sort((a, b) => a.localeCompare(b));
  for (const dateStr of sortedDates) {
    const list = byDate.get(dateStr) ?? [];
    const ddMm = formatDateVi(dateStr).slice(0, 5);
    const kind: UpcomingDeadlineDatum['kind'] =
      dateStr === todayStr ? 'today' : list.length >= 2 ? 'busy' : 'normal';
    bars.push({
      key: dateStr,
      dateStr,
      label: dateStr === todayStr ? `Hôm nay (${ddMm})` : ddMm,
      count: list.length,
      kind,
      titles: list.map((t) => t.title),
    });
  }

  return bars;
}

/**
 * Builds daily completed-task series strictly from `completedAt` within `bounds`.
 * Does NOT synthesize zero-value points for days with no completions.
 * Per-member counts group by current assignees (`task.assigneeIds`).
 */
export function buildMemberCompletionDailyData(
  tasks: Task[],
  activeMembers: TeamMember[],
  bounds: DateRangeBounds,
): MemberCompletionDailyDatum[] {
  const byDate = new Map<
    string,
    {
      teamTotal: number;
      titles: string[];
      memberCounts: Record<string, number>;
      titlesByMember: Record<string, string[]>;
    }
  >();

  for (const task of tasks) {
    if (task.status !== 'done') continue;
    const dateKey = toLocalDateKey(task.completedAt);
    if (!dateKey || !isDateKeyInRange(dateKey, bounds)) continue;

    let entry = byDate.get(dateKey);
    if (!entry) {
      entry = {
        teamTotal: 0,
        titles: [],
        memberCounts: {},
        titlesByMember: {},
      };
      for (const m of activeMembers) {
        entry.memberCounts[m.id] = 0;
        entry.titlesByMember[m.id] = [];
      }
      byDate.set(dateKey, entry);
    }

    entry.teamTotal += 1;
    entry.titles.push(task.title);

    for (const m of activeMembers) {
      if (task.assigneeIds.includes(m.id)) {
        entry.memberCounts[m.id] = (entry.memberCounts[m.id] ?? 0) + 1;
        if (!entry.titlesByMember[m.id]) entry.titlesByMember[m.id] = [];
        entry.titlesByMember[m.id].push(task.title);
      }
    }
  }

  return Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dateKey, entry]) => {
      const datum: MemberCompletionDailyDatum = {
        dateKey,
        label: formatDateVi(dateKey).slice(0, 5),
        teamTotal: entry.teamTotal,
        titles: entry.titles,
        titlesByMember: entry.titlesByMember,
      };
      for (const m of activeMembers) {
        datum[`member_${m.id}`] = entry.memberCounts[m.id] ?? 0;
      }
      return datum;
    });
}
