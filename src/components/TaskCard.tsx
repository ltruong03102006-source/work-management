'use client';

import React from 'react';
import {
  AlertCircle,
  Calendar,
  Clock3,
  GripVertical,
  MessageSquare,
  Paperclip,
} from 'lucide-react';
import {
  CATEGORY_BADGE_MAP,
  PRIORITY_META,
  STATUS_COLUMNS,
} from '@/data/teamData';
import { MemberAvatarGroup } from '@/components/MemberAvatar';
import { formatDateVi, isDueToday, isOverdue } from '@/lib/dateUtils';
import { cn } from '@/lib/utils';
import type { Task, TaskStatus } from '@/types/task';

interface TaskCardProps {
  task: Task;
  onSelect: (task: Task) => void;
  onMoveStatus: (taskId: string, targetStatus: TaskStatus) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
  onDragEnd: () => void;
  isDragging?: boolean;
}

export function TaskCard({
  task,
  onSelect,
  onMoveStatus,
  onDragStart,
  onDragEnd,
  isDragging = false,
}: TaskCardProps) {
  const overdue = isOverdue(task);
  const dueToday = isDueToday(task);
  const priority = PRIORITY_META[task.priority];
  const categoryStyle = task.category
    ? CATEGORY_BADGE_MAP[task.category] ?? 'bg-slate-100 text-slate-700 border-slate-200'
    : '';

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      onClick={() => onSelect(task)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(task);
        }
      }}
      className={cn(
        'group rounded-xl border bg-white p-3.5 shadow-2xs transition-all cursor-pointer select-none',
        'hover:shadow-sm hover:border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-300',
        overdue
          ? 'border-rose-300 bg-rose-50/25 hover:border-rose-400'
          : 'border-slate-200/90',
        isDragging && 'opacity-50 scale-[0.98]',
      )}
    >
      {/* Top badges: priority + category + overdue/today */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold',
              priority.badgeClass,
            )}
          >
            <span className={cn('h-1.5 w-1.5 rounded-full', priority.dotClass)} />
            {priority.label}
          </span>

          {task.category && (
            <span
              className={cn(
                'inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium',
                categoryStyle,
              )}
            >
              {task.category}
            </span>
          )}

          {overdue && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[11px] font-semibold text-white">
              <AlertCircle className="h-3 w-3" />
              Quá hạn
            </span>
          )}

          {!overdue && dueToday && (
            <span className="inline-flex items-center rounded-full bg-orange-100 border border-orange-200 px-2 py-0.5 text-[11px] font-semibold text-orange-800">
              Hôm nay
            </span>
          )}
        </div>

        <GripVertical
          className="h-4 w-4 text-slate-300 group-hover:text-slate-400 shrink-0 hidden sm:block"
          aria-hidden="true"
        />
      </div>

      {/* Title */}
      <h3
        className={cn(
          'text-sm font-semibold leading-snug text-slate-900 line-clamp-2',
          task.status === 'done' && 'line-through text-slate-500',
        )}
      >
        {task.title}
      </h3>

      {/* Waiting note callout */}
      {task.status === 'waiting' && (
        <div className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50/90 px-2.5 py-1.5 text-xs text-amber-900 flex items-start gap-1.5">
          <Clock3 className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
          <span className="leading-snug">
            {task.waitingNote?.trim()
              ? task.waitingNote
              : 'Chưa ghi rõ lý do chờ (bấm để bổ sung)'}
          </span>
        </div>
      )}

      {/* Footer: assignee, due date, comments/attachments, quick status move */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <MemberAvatarGroup assigneeIds={task.assigneeIds} size="xs" />

        <div className="flex items-center gap-2 text-xs text-slate-500">
          {task.comments.length > 0 && (
            <span
              className="inline-flex items-center gap-0.5 tabular-nums"
              title={`${task.comments.length} bình luận`}
            >
              <MessageSquare className="h-3.5 w-3.5 text-slate-400" />
              {task.comments.length}
            </span>
          )}

          {(task.attachments.length || task.attachmentsCount) > 0 && (
            <span
              className="inline-flex items-center gap-0.5 tabular-nums"
              title={`${task.attachments.length || task.attachmentsCount} tệp đính kèm`}
            >
              <Paperclip className="h-3.5 w-3.5 text-slate-400" />
              {task.attachments.length || task.attachmentsCount}
            </span>
          )}

          <span
            className={cn(
              'inline-flex items-center gap-1 tabular-nums',
              overdue
                ? 'font-semibold text-rose-600'
                : dueToday
                  ? 'font-semibold text-orange-700'
                  : 'text-slate-500',
            )}
            title="Hạn hoàn thành"
          >
            <Calendar className="h-3 w-3" />
            {task.dueDate ? formatDateVi(task.dueDate).slice(0, 5) : '—'}
          </span>
        </div>
      </div>

      {/* Quick status switch for mobile / keyboard / fast 1-click move */}
      <div
        className="mt-2 pt-2 border-t border-slate-100/80 flex items-center justify-between gap-2"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-[11px] text-slate-400">Chuyển nhanh:</span>
        <select
          aria-label={`Đổi trạng thái cho ${task.title}`}
          value={task.status}
          onChange={(e) => onMoveStatus(task.id, e.target.value as TaskStatus)}
          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-white focus:border-indigo-400 focus:outline-none cursor-pointer"
        >
          {STATUS_COLUMNS.map((col) => (
            <option key={col.id} value={col.id}>
              {col.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
