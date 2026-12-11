'use client';

import React, { useEffect } from 'react';
import {
  Activity,
  CheckCircle2,
  Clock3,
  ExternalLink,
  MessageSquare,
  X,
} from 'lucide-react';
import { MemberAvatar, MemberAvatarGroup } from '@/components/MemberAvatar';
import { PRIORITY_META } from '@/data/teamData';
import { formatFullDateVi } from '@/lib/dateUtils';
import type { HeatmapDayCell } from '@/lib/teamActivityMetrics';
import { cn } from '@/lib/utils';
import type { Task } from '@/types/task';

interface DayActivityDrawerProps {
  day: HeatmapDayCell | null;
  selectedMemberName: string | null;
  onClose: () => void;
  onSelectTask: (task: Task) => void;
}

export function DayActivityDrawer({
  day,
  selectedMemberName,
  onClose,
  onSelectTask,
}: DayActivityDrawerProps) {
  useEffect(() => {
    if (!day) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [day, onClose]);

  if (!day) return null;

  const fullDateLabel = formatFullDateVi(day.dateKey);

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-stretch sm:justify-end bg-slate-900/40 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="day-activity-drawer-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:w-[460px] sm:max-w-[92vw] max-h-[86vh] sm:max-h-none sm:h-full bg-white rounded-t-2xl sm:rounded-none sm:rounded-l-2xl shadow-2xl border-t sm:border-t-0 sm:border-l border-slate-200 flex flex-col overflow-hidden"
      >
        {/* Mobile grab bar */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <span className="h-1 w-10 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="shrink-0 flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 bg-white">
          <div className="min-w-0">
            <h2
              id="day-activity-drawer-title"
              className="text-base sm:text-lg font-bold text-slate-900"
            >
              {fullDateLabel}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 tabular-nums">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {day.completedCount} công việc hoàn thành
              </span>
              {selectedMemberName && (
                <span className="inline-flex items-center rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  Thành viên: {selectedMemberName}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer shrink-0"
            aria-label="Đóng chi tiết ngày"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-6 bg-slate-50/50">
          {/* Completed tasks section */}
          <section aria-label="Công việc hoàn thành trong ngày" className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Công việc đã hoàn thành ({day.completedTasks.length})
              </h3>
            </div>

            {day.completedTasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-6 text-center space-y-1">
                <CheckCircle2 className="h-6 w-6 text-slate-300 mx-auto" />
                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  {selectedMemberName
                    ? `${selectedMemberName} chưa hoàn thành công việc nào trong ngày này.`
                    : 'Không có công việc nào được hoàn thành trong ngày này.'}
                </p>
              </div>
            ) : (
              <ul className="space-y-2.5">
                {day.completedTasks.map((item) => {
                  const priorityMeta = PRIORITY_META[item.task.priority];
                  return (
                    <li key={item.task.id}>
                      <button
                        type="button"
                        onClick={() => onSelectTask(item.task)}
                        className="w-full text-left rounded-xl border border-slate-200/90 bg-white p-3.5 hover:border-indigo-300 hover:shadow-xs transition-all cursor-pointer group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors">
                            {item.task.title}
                          </span>
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold shrink-0',
                              priorityMeta.badgeClass,
                            )}
                          >
                            <span
                              className={cn('h-1.5 w-1.5 rounded-full', priorityMeta.dotClass)}
                            />
                            {priorityMeta.label}
                          </span>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <MemberAvatarGroup
                            assigneeIds={item.task.assigneeIds}
                            size="xs"
                          />
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 tabular-nums">
                            <Clock3 className="h-3 w-3" />
                            Xong lúc {item.completedTimeLabel}
                          </span>
                        </div>

                        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                          <span>
                            Người hoàn thành:{' '}
                            <strong className="text-slate-700">
                              {item.completedByName ?? 'Chưa xác định (dữ liệu cũ)'}
                            </strong>
                          </span>
                          <span className="inline-flex items-center gap-1 text-indigo-600 font-medium opacity-80 group-hover:opacity-100">
                            Chi tiết
                            <ExternalLink className="h-3 w-3" />
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Other activities section (kept strictly separate from completed count) */}
          {day.otherActivities.length > 0 && (
            <section
              aria-label="Hoạt động khác trong ngày"
              className="space-y-2.5 pt-2 border-t border-slate-200/80"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Hoạt động khác ({day.otherActivities.length})
                </h3>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                  Không tính vào số việc hoàn thành
                </span>
              </div>

              <ul className="space-y-2">
                {day.otherActivities.map((act) => (
                  <li key={act.id}>
                    <button
                      type="button"
                      onClick={() => onSelectTask(act.task)}
                      className="w-full text-left rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 hover:border-indigo-200 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <MemberAvatar memberId={act.actorId} size="xs" />
                          <span className="text-xs font-semibold text-slate-800 truncate">
                            {act.actorName}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                          {act.timeLabel}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-700">
                        {act.kind === 'comment' ? (
                          <MessageSquare className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                        ) : (
                          <Activity className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <span className="line-clamp-2">{act.action}</span>
                      </div>

                      <p className="mt-1 text-[11px] text-indigo-700 font-medium truncate">
                        Công việc: {act.task.title}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
