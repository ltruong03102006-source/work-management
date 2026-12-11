import { getHoChiMinhTodayString, toHoChiMinhDateKey } from '@/lib/dateUtils';
import type { MemberId, Task, TaskPriority, TaskStatus } from '@/types/task';

export type CalendarViewMode = 'month' | 'workweek' | 'full_week';

export interface CalendarDayTaskItem {
  task: Task;
  dayStatus: TaskStatus;
  isOverdue: boolean;
  spanPosition: 'single' | 'start' | 'middle' | 'end';
  spanStartKey: string;
  spanEndKey: string;
}

export interface CalendarDayBucket {
  dateKey: string;
  year: number;
  month: number;
  dayOfMonth: number;
  weekdayIndex: number; // 0 = Mon .. 6 = Sun
  weekdayLabel: string;
  shortWeekdayLabel: string;
  isToday: boolean;
  isWeekend: boolean;
  inCurrentMonth: boolean;
  items: CalendarDayTaskItem[];
}

export interface CalendarPeriod {
  mode: CalendarViewMode;
  rangeLabel: string;
  days: CalendarDayBucket[];
  weeks: CalendarDayBucket[][];
}

const WEEKDAY_LABELS_MON_FIRST = [
  'Thứ 2',
  'Thứ 3',
  'Thứ 4',
  'Thứ 5',
  'Thứ 6',
  'Thứ 7',
  'Chủ nhật',
];

const SHORT_WEEKDAY_LABELS_MON_FIRST = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  high: 0,
  normal: 1,
  low: 2,
};

const MAX_SPAN_DAYS = 90;

function parseYmd(dateKey: string): { year: number; month: number; day: number } {
  const [y, m, d] = dateKey.split('-').map(Number);
  return {
    year: Number.isFinite(y) ? y : 2026,
    month: Number.isFinite(m) ? m : 1,
    day: Number.isFinite(d) ? d : 1,
  };
}

function formatUtcYmd(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysYmd(dateKey: string, deltaDays: number): string {
  const { year, month, day } = parseYmd(dateKey);
  const dt = new Date(Date.UTC(year, month - 1, day + deltaDays));
  return formatUtcYmd(dt);
}

function getMondayOfWeek(dateKey: string): string {
  const { year, month, day } = parseYmd(dateKey);
  const dt = new Date(Date.UTC(year, month - 1, day));
  const monIndex = (dt.getUTCDay() + 6) % 7;
  dt.setUTCDate(dt.getUTCDate() - monIndex);
  return formatUtcYmd(dt);
}

export function isValidYmd(value: string | null | undefined): value is string {
  return Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value));
}

export function isSundayYmd(dateKey: string): boolean {
  const { year, month, day } = parseYmd(dateKey);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay() === 0;
}

function findInProgressStartKey(task: Task): string | null {
  let earliest: string | null = null;
  for (const entry of task.history ?? []) {
    const movedToInProgress =
      entry.changes?.some(
        (c) =>
          c.field === 'status' &&
          (c.newValue === 'Đang làm' || c.newValue === 'in_progress'),
      ) || /(sang\s+Đang làm|updated_status:\s*Đang làm)/i.test(entry.action || '');

    if (!movedToInProgress) continue;
    const key = toHoChiMinhDateKey(entry.timestamp);
    if (key && (!earliest || key < earliest)) {
      earliest = key;
    }
  }
  return earliest;
}

function enumerateDateKeys(startKey: string, endKey: string): string[] {
  const keys: string[] = [];
  let cursor = startKey;
  let guard = 0;
  while (cursor <= endKey && guard < MAX_SPAN_DAYS) {
    if (!isSundayYmd(cursor)) {
      keys.push(cursor);
    }
    cursor = addDaysYmd(cursor, 1);
    guard += 1;
  }
  if (keys.length === 0 && startKey <= endKey) {
    keys.push(addDaysYmd(startKey, -1));
  }
  return keys;
}

/**
 * Resolves all calendar days covered by a task's real work span:
 * - Explicit `startDate` or `in_progress` history start drives multi-day spans (never stretches from `createdAt`).
 * - `waiting` and `todo` tasks without explicit `startDate` appear only on `dueDate`.
 * - For `done` tasks, days prior to `completedAt` show 'in_progress' ("Đang làm") and the completion day shows 'done' ("Đã hoàn thành").
 * - `isOverdue` is only flagged on/after `dueDate` (not on earlier working days before the deadline).
 * - Tasks with neither `dueDate` nor `startDate` go to `unscheduledTasks` ("Chưa có hạn").
 */
export function resolveTaskCalendarEntries(
  task: Task,
  todayKey: string,
): Array<{ dateKey: string; item: CalendarDayTaskItem }> | null {
  const explicitStart = isValidYmd(task.startDate) ? task.startDate : null;
  const dueKey = isValidYmd(task.dueDate) ? task.dueDate : null;
  const completedKey =
    task.status === 'done' && task.completedAt
      ? toHoChiMinhDateKey(task.completedAt)
      : null;
  const inProgressStart = findInProgressStartKey(task);

  let spanStart: string | null = null;
  let spanEnd: string | null = null;

  if (task.status === 'done') {
    if (completedKey) {
      spanEnd = completedKey;
      spanStart = explicitStart ?? inProgressStart ?? completedKey;
      if (spanStart > spanEnd) spanStart = spanEnd;
    } else if (dueKey) {
      spanStart = explicitStart && explicitStart <= dueKey ? explicitStart : dueKey;
      spanEnd = dueKey;
    } else {
      return null;
    }
  } else if (dueKey) {
    if (task.status === 'in_progress') {
      spanStart = explicitStart ?? inProgressStart ?? dueKey;
      if (spanStart > dueKey) spanStart = dueKey;
      spanEnd = dueKey;
    } else {
      // todo or waiting: only span if user explicitly set startDate; otherwise place on dueDate
      spanStart = explicitStart && explicitStart <= dueKey ? explicitStart : dueKey;
      spanEnd = dueKey;
    }
  } else if (explicitStart) {
    spanStart = explicitStart;
    spanEnd = explicitStart >= todayKey ? explicitStart : todayKey;
  } else {
    return null;
  }

  const dateKeys = enumerateDateKeys(spanStart, spanEnd);
  const taskIsOverdue =
    task.status !== 'done' && Boolean(dueKey && dueKey < todayKey);

  return dateKeys.map((dateKey, idx) => {
    const spanPosition: CalendarDayTaskItem['spanPosition'] =
      dateKeys.length === 1
        ? 'single'
        : idx === 0
          ? 'start'
          : idx === dateKeys.length - 1
            ? 'end'
            : 'middle';

    let dayStatus: TaskStatus = task.status;
    if (task.status === 'done' && completedKey) {
      const effectiveDoneKey = isSundayYmd(completedKey)
        ? dateKeys[dateKeys.length - 1]
        : completedKey;
      dayStatus = dateKey === effectiveDoneKey ? 'done' : 'in_progress';
    }

    const isOverdueOnDay =
      taskIsOverdue &&
      Boolean(
        dueKey &&
          (dateKey >= dueKey ||
            (isSundayYmd(dueKey) && dateKey === dateKeys[dateKeys.length - 1])),
      );

    return {
      dateKey,
      item: {
        task,
        dayStatus,
        isOverdue: isOverdueOnDay,
        spanPosition,
        spanStartKey: spanStart!,
        spanEndKey: spanEnd!,
      },
    };
  });
}

export function sortCalendarItems(items: CalendarDayTaskItem[]): CalendarDayTaskItem[] {
  return [...items].sort((a, b) => {
    const aDone = a.dayStatus === 'done' ? 1 : 0;
    const bDone = b.dayStatus === 'done' ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;

    const aOverdue = a.isOverdue ? 0 : 1;
    const bOverdue = b.isOverdue ? 0 : 1;
    if (aOverdue !== bOverdue) return aOverdue - bOverdue;

    const pDiff = PRIORITY_WEIGHT[a.task.priority] - PRIORITY_WEIGHT[b.task.priority];
    if (pDiff !== 0) return pDiff;

    return b.task.updatedAt.localeCompare(a.task.updatedAt);
  });
}

export function sortUnscheduledTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    const aDone = a.status === 'done' ? 1 : 0;
    const bDone = b.status === 'done' ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;

    const pDiff = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
    if (pDiff !== 0) return pDiff;

    return b.updatedAt.localeCompare(a.updatedAt);
  });
}

export function partitionTasksForCalendar(
  tasks: Task[],
  memberFilter: MemberId | 'all' | 'unassigned',
  statusFilter: TaskStatus | 'all',
  todayKey = getHoChiMinhTodayString(),
): {
  scheduledByDate: Map<string, CalendarDayTaskItem[]>;
  unscheduledTasks: Task[];
  totalFilteredCount: number;
} {
  const seenIds = new Set<string>();
  const scheduledByDate = new Map<string, CalendarDayTaskItem[]>();
  const unscheduledTasks: Task[] = [];
  let totalFilteredCount = 0;

  for (const task of tasks) {
    if (!task?.id || seenIds.has(task.id)) continue;
    seenIds.add(task.id);

    if (memberFilter === 'unassigned' && task.assigneeIds.length > 0) {
      continue;
    }
    if (
      memberFilter !== 'all' &&
      memberFilter !== 'unassigned' &&
      !task.assigneeIds.includes(memberFilter)
    ) {
      continue;
    }

    const entries = resolveTaskCalendarEntries(task, todayKey);
    if (!entries) {
      if (statusFilter === 'all' || task.status === statusFilter) {
        unscheduledTasks.push(task);
        totalFilteredCount += 1;
      }
      continue;
    }

    let matchedAnyDay = false;
    for (const { dateKey, item } of entries) {
      if (statusFilter !== 'all' && item.dayStatus !== statusFilter) {
        continue;
      }
      matchedAnyDay = true;
      const list = scheduledByDate.get(dateKey) ?? [];
      list.push(item);
      scheduledByDate.set(dateKey, list);
    }
    if (matchedAnyDay) {
      totalFilteredCount += 1;
    }
  }

  for (const [dateKey, list] of scheduledByDate.entries()) {
    scheduledByDate.set(dateKey, sortCalendarItems(list));
  }

  return {
    scheduledByDate,
    unscheduledTasks: sortUnscheduledTasks(unscheduledTasks),
    totalFilteredCount,
  };
}

export function shiftCalendarAnchor(
  anchorKey: string,
  mode: CalendarViewMode,
  direction: -1 | 1,
): string {
  if (mode === 'workweek' || mode === 'full_week') {
    return addDaysYmd(anchorKey, direction * 7);
  }
  const { year, month } = parseYmd(anchorKey);
  const shifted = new Date(Date.UTC(year, month - 1 + direction, 1));
  return formatUtcYmd(shifted);
}

function formatWeekRangeLabel(startKey: string, endKey: string): string {
  const s = parseYmd(startKey);
  const e = parseYmd(endKey);
  if (s.year === e.year && s.month === e.month) {
    return `${s.day} – ${e.day} tháng ${s.month}, ${s.year}`;
  }
  if (s.year === e.year) {
    return `${s.day} th${s.month} – ${e.day} th${e.month}, ${s.year}`;
  }
  return `${s.day}/${s.month}/${s.year} – ${e.day}/${e.month}/${e.year}`;
}

export function buildCalendarPeriod(
  anchorKey: string,
  mode: CalendarViewMode,
  scheduledByDate: Map<string, CalendarDayTaskItem[]>,
  todayKey = getHoChiMinhTodayString(),
): CalendarPeriod {
  const anchor = parseYmd(anchorKey);

  const makeDay = (
    dateKey: string,
    currentMonth: number,
    currentYear: number,
  ): CalendarDayBucket => {
    const { year, month, day } = parseYmd(dateKey);
    const dt = new Date(Date.UTC(year, month - 1, day));
    const weekdayIndex = (dt.getUTCDay() + 6) % 7;
    return {
      dateKey,
      year,
      month,
      dayOfMonth: day,
      weekdayIndex,
      weekdayLabel: WEEKDAY_LABELS_MON_FIRST[weekdayIndex],
      shortWeekdayLabel: SHORT_WEEKDAY_LABELS_MON_FIRST[weekdayIndex],
      isToday: dateKey === todayKey,
      isWeekend: weekdayIndex >= 5,
      inCurrentMonth: year === currentYear && month === currentMonth,
      items: scheduledByDate.get(dateKey) ?? [],
    };
  };

  if (mode === 'workweek' || mode === 'full_week') {
    const mondayKey = getMondayOfWeek(anchorKey);
    const dayCount = mode === 'workweek' ? 5 : 7;
    const days: CalendarDayBucket[] = [];
    for (let i = 0; i < dayCount; i += 1) {
      const key = addDaysYmd(mondayKey, i);
      days.push(makeDay(key, anchor.month, anchor.year));
    }
    return {
      mode,
      rangeLabel: formatWeekRangeLabel(days[0].dateKey, days[days.length - 1].dateKey),
      days,
      weeks: [days],
    };
  }

  // Month mode: Monday of week containing 1st -> Sunday of week containing last day
  const firstOfMonthKey = formatUtcYmd(
    new Date(Date.UTC(anchor.year, anchor.month - 1, 1)),
  );
  const lastOfMonthDate = new Date(Date.UTC(anchor.year, anchor.month, 0));
  const lastOfMonthKey = formatUtcYmd(lastOfMonthDate);
  const lastMonIndex = (lastOfMonthDate.getUTCDay() + 6) % 7;

  const gridStartKey = getMondayOfWeek(firstOfMonthKey);
  const gridEndKey = addDaysYmd(lastOfMonthKey, 6 - lastMonIndex);

  const days: CalendarDayBucket[] = [];
  const weeks: CalendarDayBucket[][] = [];
  let cursorKey = gridStartKey;

  while (cursorKey <= gridEndKey) {
    const week: CalendarDayBucket[] = [];
    for (let i = 0; i < 7; i += 1) {
      const bucket = makeDay(cursorKey, anchor.month, anchor.year);
      days.push(bucket);
      week.push(bucket);
      cursorKey = addDaysYmd(cursorKey, 1);
    }
    weeks.push(week);
  }

  return {
    mode,
    rangeLabel: `Tháng ${anchor.month}, ${anchor.year}`,
    days,
    weeks,
  };
}
