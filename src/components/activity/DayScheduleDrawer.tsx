'use client';

import React, { useEffect } from 'react';
import { CalendarDays, Plus, X } from 'lucide-react';
import { CalendarTaskCard } from '@/components/activity/CalendarTaskCard';
import { formatFullDateVi } from '@/lib/dateUtils';
import { isSundayYmd, type CalendarDayTaskItem } from '@/lib/teamCalendarUtils';
import type { Task } from '@/types/task';

interface DayScheduleDrawerProps {
  dateKey: string | null;
  items: CalendarDayTaskItem[];
  todayKey: string;
  selectedMemberName: string | null;
  onClose: () => void;
  onSelectTask: (task: Task) => void;
  onCreateTaskForDate?: (dateKey: string) => void;
}

export function DayScheduleDrawer({
  dateKey,
  items,
  todayKey,
  selectedMemberName,
  onClose,
  onSelectTask,
  onCreateTaskForDate,
}: DayScheduleDrawerProps) {
  useEffect(() => {
    if (!dateKey) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dateKey, onClose]);

  if (!dateKey) return null;

  const isToday = dateKey === todayKey;
  const isSunday = isSundayYmd(dateKey);

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-stretch sm:justify-end bg-slate-900/40 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="day-schedule-drawer-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:w-[460px] sm:max-w-[92vw] max-h-[86vh] sm:max-h-none sm:h-full bg-white rounded-t-2xl sm:rounded-none sm:rounded-l-2xl shadow-2xl border-t sm:border-t-0 sm:border-l border-slate-200 flex flex-col overflow-hidden"
      >
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <span className="h-1 w-10 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        <div className="shrink-0 flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 bg-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="day-schedule-drawer-title"
                className="text-base sm:text-lg font-bold text-slate-900"
              >
                {formatFullDateVi(dateKey)}
              </h2>
              {isToday && (
                <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                  Hôm nay
                </span>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                <CalendarDays className="h-3.5 w-3.5 text-indigo-600" />
                {items.length} công việc trong ngày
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
            aria-label="Đóng danh sách công việc trong ngày"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4 bg-slate-50/50">
          {onCreateTaskForDate && !isSunday && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onCreateTaskForDate(dateKey);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tạo công việc cho ngày này
            </button>
          )}

          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center space-y-1.5">
              <CalendarDays className="h-7 w-7 text-slate-300 mx-auto" />
              <p className="text-xs sm:text-sm font-medium text-slate-600">
                {isSunday
                  ? 'Ngày Chủ nhật là ngày nghỉ — không chia công việc vào ngày này.'
                  : selectedMemberName
                    ? `${selectedMemberName} không có công việc nào trong ngày này.`
                    : 'Chưa có công việc nào trong ngày này.'}
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {items.map((item) => (
                <li key={`${item.task.id}-${dateKey}`}>
                  <CalendarTaskCard
                    item={item}
                    variant="drawer"
                    onSelectTask={onSelectTask}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
