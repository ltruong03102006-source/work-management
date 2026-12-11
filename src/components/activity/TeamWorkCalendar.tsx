'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { CalendarTaskCard } from '@/components/activity/CalendarTaskCard';
import { DayScheduleDrawer } from '@/components/activity/DayScheduleDrawer';
import { STATUS_COLUMNS } from '@/data/teamData';
import {
  formatShortDateVi,
  getHoChiMinhTodayString,
} from '@/lib/dateUtils';
import {
  buildCalendarPeriod,
  isValidYmd,
  partitionTasksForCalendar,
  shiftCalendarAnchor,
  type CalendarDayBucket,
  type CalendarViewMode,
} from '@/lib/teamCalendarUtils';
import { cn } from '@/lib/utils';
import { useTeamMembers } from '@/services/teamMemberService';
import type { MemberId, Task, TaskStatus } from '@/types/task';

interface TeamWorkCalendarProps {
  tasks: Task[];
  memberFilter: MemberId | 'all' | 'unassigned';
  onClearMemberFilter?: () => void;
  statusFilter: TaskStatus | 'all';
  onChangeStatusFilter: (status: TaskStatus | 'all') => void;
  onSelectTask: (task: Task) => void;
  onCreateTaskForDate?: (dateKey?: string) => void;
}

const VIEW_MODES: Array<{ id: CalendarViewMode; label: string }> = [
  { id: 'month', label: 'Tháng' },
  { id: 'workweek', label: 'Tuần làm việc' },
  { id: 'full_week', label: 'Cả tuần' },
];

const MAX_MONTH_CELL_ITEMS = 2;
const MAX_WEEK_CELL_ITEMS = 4;
const DEFAULT_MONTH_ROW_HEIGHT = 90;
const DEFAULT_WEEK_ROW_HEIGHT = 148;
const MAX_ROW_HEIGHT = 720;
const CARD_ROW_HEIGHT = 42;
const CELL_HEADER_HEIGHT = 36;

export function TeamWorkCalendar({
  tasks,
  memberFilter,
  onClearMemberFilter,
  statusFilter,
  onChangeStatusFilter,
  onSelectTask,
  onCreateTaskForDate,
}: TeamWorkCalendarProps) {
  const members = useTeamMembers();
  const todayKey = getHoChiMinhTodayString();

  const [viewMode, setViewMode] = useState<CalendarViewMode>('month');
  const [anchorDateKey, setAnchorDateKey] = useState<string>(todayKey);
  const [drawerDateKey, setDrawerDateKey] = useState<string | null>(null);
  const [rowHeights, setRowHeights] = useState<Record<string, number>>({});
  const [resizingWeekKey, setResizingWeekKey] = useState<string | null>(null);
  const dragStateRef = useRef<{
    weekKey: string;
    startY: number;
    startHeight: number;
    minHeight: number;
  } | null>(null);

  useEffect(() => {
    if (!resizingWeekKey) return;

    const handlePointerMove = (event: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      const deltaY = event.clientY - drag.startY;
      const clamped = Math.max(
        drag.minHeight,
        Math.min(MAX_ROW_HEIGHT, Math.round(drag.startHeight + deltaY)),
      );
      setRowHeights((prev) => ({
        ...prev,
        [drag.weekKey]: clamped,
      }));
    };

    const handlePointerUp = () => {
      dragStateRef.current = null;
      setResizingWeekKey(null);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [resizingWeekKey]);

  const startRowResize = (
    event: React.PointerEvent<HTMLDivElement>,
    weekKey: string,
    minHeight: number,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    const rowEl = event.currentTarget.previousElementSibling as HTMLElement | null;
    const measuredHeight = rowEl?.getBoundingClientRect().height ?? minHeight;
    dragStateRef.current = {
      weekKey,
      startY: event.clientY,
      startHeight: measuredHeight,
      minHeight,
    };
    setResizingWeekKey(weekKey);
    document.body.style.cursor = 'ns-resize';
    document.body.style.userSelect = 'none';
  };

  const toggleRowAutoFit = (
    weekKey: string,
    maxTasksInWeek: number,
    minHeight: number,
  ) => {
    setRowHeights((prev) => {
      if (prev[weekKey] !== undefined) {
        const next = { ...prev };
        delete next[weekKey];
        return next;
      }
      const targetHeight = Math.min(
        MAX_ROW_HEIGHT,
        Math.max(minHeight + 36, CELL_HEADER_HEIGHT + maxTasksInWeek * 44),
      );
      return { ...prev, [weekKey]: targetHeight };
    });
  };

  const selectedMember = useMemo(
    () =>
      memberFilter === 'all' || memberFilter === 'unassigned'
        ? null
        : members.find((m) => m.id === memberFilter) ?? null,
    [members, memberFilter],
  );

  const { scheduledByDate, unscheduledTasks, totalFilteredCount } = useMemo(
    () => partitionTasksForCalendar(tasks, memberFilter, statusFilter, todayKey),
    [tasks, memberFilter, statusFilter, todayKey],
  );

  const period = useMemo(
    () => buildCalendarPeriod(anchorDateKey, viewMode, scheduledByDate, todayKey),
    [anchorDateKey, viewMode, scheduledByDate, todayKey],
  );

  const drawerItems = drawerDateKey ? scheduledByDate.get(drawerDateKey) ?? [] : [];

  const handleJumpDate = (value: string) => {
    if (isValidYmd(value)) {
      setAnchorDateKey(value);
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Compact Calendar Card */}
      <section
        aria-label="Lịch công việc của team"
        className="rounded-2xl border border-slate-200/90 bg-white shadow-2xs overflow-hidden"
      >
        {/* Top Toolbar */}
        <div className="border-b border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 bg-white">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAnchorDateKey(todayKey)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                anchorDateKey === todayKey
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
              )}
            >
              <Calendar className="h-3.5 w-3.5 text-indigo-600" />
              Hôm nay
            </button>

            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() =>
                  setAnchorDateKey((prev) => shiftCalendarAnchor(prev, viewMode, -1))
                }
                aria-label={viewMode === 'month' ? 'Tháng trước' : 'Tuần trước'}
                title={viewMode === 'month' ? 'Tháng trước' : 'Tuần trước'}
                className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-l-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="h-4 w-px bg-slate-200" aria-hidden="true" />
              <button
                type="button"
                onClick={() =>
                  setAnchorDateKey((prev) => shiftCalendarAnchor(prev, viewMode, 1))
                }
                aria-label={viewMode === 'month' ? 'Tháng tiếp theo' : 'Tuần tiếp theo'}
                title={viewMode === 'month' ? 'Tháng tiếp theo' : 'Tuần tiếp theo'}
                className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-r-lg transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <h2 className="text-sm sm:text-base font-bold text-slate-900 px-1 tabular-nums">
              {period.rangeLabel}
            </h2>

            <label className="sr-only" htmlFor="calendar-quick-date">
              Chọn ngày nhanh trên lịch
            </label>
            <input
              id="calendar-quick-date"
              type="date"
              value={anchorDateKey}
              onChange={(e) => handleJumpDate(e.target.value)}
              title="Chuyển nhanh tới ngày"
              className="rounded-lg border border-slate-200 bg-slate-50/70 px-2 py-1 text-xs font-medium text-slate-700 focus:border-indigo-400 focus:bg-white focus:outline-none cursor-pointer"
            />
          </div>

          {/* Mode switcher */}
          <div
            role="group"
            aria-label="Chế độ xem lịch"
            className="inline-flex rounded-lg bg-slate-100 p-0.5 gap-0.5 ml-auto"
          >
            {VIEW_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setViewMode(m.id)}
                aria-pressed={viewMode === m.id}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  viewMode === m.id
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900',
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filter + Status Legend + Create CTA (member filter comes from top HeaderBar) */}
        <div className="border-b border-slate-100 bg-slate-50/60 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_COLUMNS.map((col) => (
              <span
                key={col.id}
                className={cn(
                  'inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-medium border',
                  col.badgeClass,
                )}
              >
                {col.id === 'done' && <CheckCircle2 className="h-2.5 w-2.5" />}
                {col.label}
              </span>
            ))}
            <span className="inline-flex items-center gap-0.5 rounded border border-rose-200 bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700">
              <AlertTriangle className="h-2.5 w-2.5" />
              Quá hạn
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            <select
              aria-label="Lọc lịch theo trạng thái"
              value={statusFilter}
              onChange={(e) =>
                onChangeStatusFilter(e.target.value as TaskStatus | 'all')
              }
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-indigo-400 focus:outline-none cursor-pointer"
            >
              <option value="all">Tất cả trạng thái</option>
              {STATUS_COLUMNS.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.label}
                </option>
              ))}
            </select>

            {onCreateTaskForDate && (
              <button
                type="button"
                onClick={() => onCreateTaskForDate(todayKey)}
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Tạo công việc
              </button>
            )}
          </div>
        </div>

        {/* Empty filter notice */}
        {totalFilteredCount === 0 && (
          <div className="border-b border-slate-100 bg-slate-50/40 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>Không có công việc nào khớp bộ lọc hiện tại.</span>
            {(memberFilter !== 'all' || statusFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  onClearMemberFilter?.();
                  onChangeStatusFilter('all');
                }}
                className="font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Xóa bộ lọc
              </button>
            )}
          </div>
        )}

        {/* Compact Calendar Grid (only horizontally scrollable on narrow viewports so desktop wheel scroll never traps) */}
        <div className="w-full overflow-x-auto md:overflow-visible">
          <div
            className={cn(
              viewMode === 'workweek'
                ? 'min-w-[660px] md:min-w-0'
                : 'min-w-[740px] md:min-w-0',
            )}
          >
            {/* Weekday header */}
            <div
              className={cn(
                'grid border-b border-slate-200',
                viewMode === 'workweek' ? 'grid-cols-5' : 'grid-cols-7',
              )}
            >
              {(viewMode === 'workweek'
                ? ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6']
                : ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật']
              ).map((label, idx) => (
                <div
                  key={label}
                  className={cn(
                    'px-2 py-1.5 text-center text-xs font-bold tracking-tight',
                    idx > 0 && 'border-l border-slate-200/80',
                    idx >= 5
                      ? 'bg-rose-100/80 text-rose-900'
                      : 'bg-sky-100/85 text-slate-800',
                  )}
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Week / Month rows */}
            <div className="divide-y divide-slate-200/80">
              {period.weeks.map((week) => {
                const weekKey = week[0].dateKey;
                const defaultMinHeight =
                  viewMode === 'month'
                    ? DEFAULT_MONTH_ROW_HEIGHT
                    : DEFAULT_WEEK_ROW_HEIGHT;
                const defaultMaxItems =
                  viewMode === 'month'
                    ? MAX_MONTH_CELL_ITEMS
                    : MAX_WEEK_CELL_ITEMS;
                const customHeight = rowHeights[weekKey];
                const maxTasksInWeek = Math.max(
                  0,
                  ...week.map((d) => d.items.length),
                );
                const maxItemsForRow =
                  customHeight !== undefined && customHeight > defaultMinHeight
                    ? Math.max(
                        defaultMaxItems,
                        Math.floor(
                          (customHeight - CELL_HEADER_HEIGHT) / CARD_ROW_HEIGHT,
                        ),
                      )
                    : defaultMaxItems;
                const isResizingThisRow = resizingWeekKey === weekKey;

                return (
                  <div key={weekKey} className="relative">
                    <div
                      style={
                        customHeight !== undefined
                          ? { minHeight: `${customHeight}px` }
                          : undefined
                      }
                      className={cn(
                        'grid',
                        viewMode === 'workweek' ? 'grid-cols-5' : 'grid-cols-7',
                      )}
                    >
                      {week.map((day: CalendarDayBucket, dayIdx) => {
                        const visibleItems = day.items.slice(0, maxItemsForRow);
                        const hiddenCount = day.items.length - visibleItems.length;

                        return (
                          <div
                            key={day.dateKey}
                            onClick={() => setDrawerDateKey(day.dateKey)}
                            className={cn(
                              'p-1.5 flex flex-col gap-1 transition-colors cursor-pointer group',
                              customHeight === undefined &&
                                (viewMode === 'month'
                                  ? 'min-h-[82px] sm:min-h-[90px]'
                                  : 'min-h-[148px]'),
                              dayIdx > 0 && 'border-l border-slate-200/80',
                              viewMode === 'month' && !day.inCurrentMonth
                                ? 'bg-slate-50/80 text-slate-400'
                                : day.isToday
                                  ? 'bg-indigo-50/40'
                                  : day.weekdayIndex === 6
                                    ? 'bg-rose-50/35'
                                    : 'bg-white hover:bg-slate-50/60',
                            )}
                          >
                            <div className="flex items-center justify-between gap-1">
                              {onCreateTaskForDate && day.weekdayIndex !== 6 ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onCreateTaskForDate(day.dateKey);
                                  }}
                                  aria-label={`Tạo công việc ngày ${formatShortDateVi(day.dateKey)}`}
                                  title="Tạo công việc cho ngày này"
                                  className="opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex h-4 w-4 items-center justify-center rounded border border-slate-200 bg-white text-slate-500 hover:border-indigo-300 hover:text-indigo-700 transition-opacity cursor-pointer"
                                >
                                  <Plus className="h-2.5 w-2.5" />
                                </button>
                              ) : (
                                <span />
                              )}

                              <span
                                className={cn(
                                  'inline-flex h-5 min-w-5 px-1 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums',
                                  day.isToday
                                    ? 'bg-indigo-600 text-white font-bold'
                                    : viewMode === 'month' && !day.inCurrentMonth
                                      ? 'text-slate-400'
                                      : 'text-slate-700',
                                )}
                              >
                                {day.dayOfMonth}
                                {day.dayOfMonth === 1 ? `/${day.month}` : ''}
                              </span>
                            </div>

                            <div className="space-y-1">
                              {visibleItems.map((item) => (
                                <CalendarTaskCard
                                  key={`${item.task.id}-${day.dateKey}`}
                                  item={item}
                                  variant="cell"
                                  onSelectTask={onSelectTask}
                                />
                              ))}

                              {hiddenCount > 0 && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setDrawerDateKey(day.dateKey);
                                  }}
                                  className="w-full rounded bg-indigo-50 px-1.5 py-0.5 text-left text-[10px] font-semibold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                                >
                                  + {hiddenCount} việc khác
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Invisible border-line drag-to-resize handle (highlights only on hover/drag) */}
                    <div
                      role="separator"
                      aria-orientation="horizontal"
                      aria-label={`Kéo dãn chiều cao hàng tuần từ ${formatShortDateVi(weekKey)}`}
                      title="Kéo xuống để mở rộng hàng xem hết việc (nhấp đúp để tự vừa/thu gọn)"
                      onPointerDown={(e) =>
                        startRowResize(e, weekKey, defaultMinHeight)
                      }
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        toggleRowAutoFit(weekKey, maxTasksInWeek, defaultMinHeight);
                      }}
                      className="absolute inset-x-0 bottom-0 h-[5px] z-10 flex items-end cursor-ns-resize touch-none group/resize"
                    >
                      <span
                        className={cn(
                          'w-full h-[2px] transition-colors',
                          isResizingThisRow
                            ? 'bg-indigo-500'
                            : 'bg-transparent group-hover/resize:bg-indigo-400/80',
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Unscheduled tasks ("Chưa có hạn") */}
      <section
        aria-label="Công việc chưa có hạn"
        className="rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-2xs space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-amber-50 text-amber-700 shrink-0">
              <CalendarClock className="h-3.5 w-3.5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Chưa có hạn
                </h3>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 tabular-nums">
                  {unscheduledTasks.length}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Công việc chưa đặt ngày bắt đầu/hạn hoàn thành (bấm để bổ sung ngày)
                {selectedMember ? ` · Lọc theo ${selectedMember.name}` : ''}.
              </p>
            </div>
          </div>

          {onCreateTaskForDate && (
            <button
              type="button"
              onClick={() => onCreateTaskForDate('')}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Thêm việc chưa có hạn
            </button>
          )}
        </div>

        {unscheduledTasks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-3 py-3 text-center text-xs text-slate-500">
            Không có công việc nào chưa đặt hạn phù hợp bộ lọc hiện tại.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
            {unscheduledTasks.map((task) => (
              <CalendarTaskCard
                key={task.id}
                item={{
                  task,
                  dayStatus: task.status,
                  isOverdue: false,
                  spanPosition: 'single',
                  spanStartKey: '',
                  spanEndKey: '',
                }}
                variant="cell"
                onSelectTask={onSelectTask}
              />
            ))}
          </div>
        )}
      </section>

      {/* Day Schedule Drawer */}
      <DayScheduleDrawer
        dateKey={drawerDateKey}
        items={drawerItems}
        todayKey={todayKey}
        selectedMemberName={selectedMember ? selectedMember.name : null}
        onClose={() => setDrawerDateKey(null)}
        onSelectTask={onSelectTask}
        onCreateTaskForDate={onCreateTaskForDate}
      />
    </div>
  );
}
