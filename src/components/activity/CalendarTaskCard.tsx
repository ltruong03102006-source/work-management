'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, Clock3, Flag, Play } from 'lucide-react';
import { MemberAvatarGroup } from '@/components/MemberAvatar';
import { PRIORITY_META, STATUS_COLUMNS, STATUS_LABELS } from '@/data/teamData';
import { formatDateVi, toHoChiMinhDateKey } from '@/lib/dateUtils';
import type { CalendarDayTaskItem } from '@/lib/teamCalendarUtils';
import { cn } from '@/lib/utils';
import { useTeamMembers } from '@/services/teamMemberService';
import type { Task, TaskStatus } from '@/types/task';

interface CalendarTaskCardProps {
  item: CalendarDayTaskItem;
  variant?: 'cell' | 'drawer';
  onSelectTask: (task: Task) => void;
}

const STATUS_BADGE_MAP: Record<TaskStatus, string> = STATUS_COLUMNS.reduce(
  (acc, col) => {
    acc[col.id] = col.badgeClass;
    return acc;
  },
  {} as Record<TaskStatus, string>,
);

const AVATAR_HEX_ACCENTS: Record<string, string> = {
  'bg-indigo-600': '#4f46e5',
  'bg-emerald-600': '#059669',
  'bg-amber-500': '#f59e0b',
  'bg-fuchsia-600': '#c026d3',
  'bg-cyan-600': '#0891b2',
  'bg-violet-600': '#7c3aed',
  'bg-rose-600': '#e11d48',
  'bg-teal-600': '#0d9488',
  'bg-slate-600': '#475569',
  'bg-slate-500': '#64748b',
};

const CELL_TONE_CLASSES: Record<TaskStatus, string> = {
  todo: 'border-slate-200 bg-slate-50/90 hover:border-slate-300 text-slate-800',
  in_progress:
    'border-amber-200/90 bg-amber-50/85 hover:border-amber-300 text-slate-900',
  waiting:
    'border-orange-200/90 bg-orange-50/80 hover:border-orange-300 text-slate-900',
  done: 'border-emerald-200/90 bg-emerald-50/85 hover:border-emerald-300 text-emerald-950',
};

const CELL_STATUS_TEXT_CLASSES: Record<TaskStatus, string> = {
  todo: 'text-slate-600',
  in_progress: 'text-blue-700',
  waiting: 'text-amber-800',
  done: 'text-emerald-700',
};

export function CalendarTaskCard({
  item,
  variant = 'cell',
  onSelectTask,
}: CalendarTaskCardProps) {
  const { task, dayStatus, isOverdue, spanPosition, spanStartKey, spanEndKey } = item;
  const members = useTeamMembers();

  const assigneeNames =
    task.assigneeIds.length > 0
      ? task.assigneeIds
          .map((id) => members.find((m) => m.id === id)?.name ?? id)
          .join(', ')
      : 'Chưa giao';

  const primaryMember = task.assigneeIds[0]
    ? members.find((m) => m.id === task.assigneeIds[0])
    : undefined;
  const accentColor = primaryMember
    ? AVATAR_HEX_ACCENTS[primaryMember.avatarBg] ?? '#4f46e5'
    : '#94a3b8';

  const isDayDone = dayStatus === 'done';
  const dayStatusLabel = isDayDone ? 'Đã hoàn thành' : STATUS_LABELS[dayStatus];
  const priorityMeta = PRIORITY_META[task.priority];
  const completedDateKey =
    task.status === 'done' && task.completedAt
      ? toHoChiMinhDateKey(task.completedAt)
      : null;

  const isStart = spanPosition === 'start';
  const isMiddle = spanPosition === 'middle';
  const isEnd = spanPosition === 'end';

  const cellStatusText = (() => {
    if (isDayDone) return dayStatusLabel;
    if (isOverdue) {
      return isStart ? `Bắt đầu · Quá hạn` : `${dayStatusLabel} · Quá hạn`;
    }
    if (isStart) return `Bắt đầu · ${dayStatusLabel}`;
    if (isEnd) return `${dayStatusLabel} · Hạn cuối`;
    return dayStatusLabel;
  })();

  if (variant === 'cell') {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelectTask(task);
        }}
        style={{ borderLeftColor: accentColor }}
        className={cn(
          'w-full text-left rounded-[5px] border px-1.5 py-1 transition-colors cursor-pointer group',
          isStart ? 'border-l-[4px]' : 'border-l-[3px]',
          isOverdue && !isDayDone
            ? 'border-rose-200 bg-rose-50/85 hover:border-rose-300 text-slate-900'
            : CELL_TONE_CLASSES[dayStatus],
        )}
        title={`${task.title} · ${cellStatusText} · ${assigneeNames}`}
      >
        <div
          className={cn(
            'text-[11px] leading-snug truncate group-hover:text-indigo-700',
            isMiddle ? 'font-medium text-slate-700' : 'font-semibold',
          )}
        >
          {isMiddle && (
            <span className="text-slate-400 mr-0.5 select-none" aria-hidden="true">
              ↳
            </span>
          )}
          {task.title}
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-1.5 text-[10px] leading-normal">
          <span
            className={cn(
              'inline-flex items-center gap-0.5 font-semibold min-w-0',
              isOverdue && !isDayDone
                ? 'text-rose-700'
                : CELL_STATUS_TEXT_CLASSES[dayStatus],
            )}
          >
            {isDayDone ? (
              <CheckCircle2 className="h-2.5 w-2.5 shrink-0" />
            ) : isStart ? (
              <Play className="h-2 w-2 shrink-0 fill-current" />
            ) : isEnd && !isOverdue ? (
              <Flag className="h-2 w-2 shrink-0" />
            ) : null}
            <span className="truncate leading-normal">{cellStatusText}</span>
          </span>
          <span className="text-slate-600 font-medium truncate max-w-[38%] shrink-0 leading-normal">
            {assigneeNames}
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onSelectTask(task);
      }}
      style={{ borderLeftColor: accentColor }}
      className={cn(
        'w-full text-left rounded-xl border border-l-[3.5px] p-3 shadow-2xs transition-all cursor-pointer group space-y-2',
        isOverdue && !isDayDone
          ? 'border-rose-200 bg-rose-50/50 hover:border-rose-300'
          : isDayDone
            ? 'border-emerald-200/80 bg-emerald-50/30 hover:border-emerald-300'
            : 'border-slate-200/90 bg-white hover:border-indigo-300 hover:shadow-xs',
      )}
    >
      <div className="text-xs sm:text-sm font-semibold leading-snug text-slate-900 group-hover:text-indigo-700">
        {task.title}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold',
            STATUS_BADGE_MAP[dayStatus],
          )}
        >
          {isDayDone && <CheckCircle2 className="h-3 w-3 shrink-0" />}
          {dayStatusLabel}
        </span>

        {isOverdue && !isDayDone && (
          <span className="inline-flex items-center gap-0.5 rounded-full border border-rose-200 bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
            <AlertTriangle className="h-2.5 w-2.5 shrink-0" />
            Quá hạn
          </span>
        )}

        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-medium',
            priorityMeta.badgeClass,
          )}
        >
          <span className={cn('h-1.5 w-1.5 rounded-full', priorityMeta.dotClass)} />
          {priorityMeta.label}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-100/90">
        <MemberAvatarGroup assigneeIds={task.assigneeIds} size="xs" maxVisible={3} />

        <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500 tabular-nums">
          {spanPosition !== 'single' && spanStartKey && spanEndKey && (
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600 font-medium">
              {formatDateVi(spanStartKey).slice(0, 5)} →{' '}
              {formatDateVi(spanEndKey).slice(0, 5)}
            </span>
          )}
          {task.dueDate && (
            <span>Hạn: {formatDateVi(task.dueDate).slice(0, 5)}</span>
          )}
          {completedDateKey && (
            <span className="inline-flex items-center gap-0.5 font-medium text-emerald-700">
              <Clock3 className="h-2.5 w-2.5 shrink-0" />
              Xong {formatDateVi(completedDateKey).slice(0, 5)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
