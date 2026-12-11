'use client';

import React, { useState } from 'react';
import { Inbox, Plus } from 'lucide-react';
import { STATUS_COLUMNS } from '@/data/teamData';
import { TaskCard } from '@/components/TaskCard';
import { cn } from '@/lib/utils';
import type { Task, TaskStatus } from '@/types/task';

interface KanbanBoardProps {
  tasks: Task[];
  hasActiveFilter: boolean;
  onSelectTask: (task: Task) => void;
  onMoveStatus: (taskId: string, targetStatus: TaskStatus) => void;
  onCreateInStatus: (status: TaskStatus) => void;
  onClearFilters: () => void;
}

export function KanbanBoard({
  tasks,
  hasActiveFilter,
  onSelectTask,
  onMoveStatus,
  onCreateInStatus,
  onClearFilters,
}: KanbanBoardProps) {
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const [dragOverStatus, setDragOverStatus] = useState<TaskStatus | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    setDraggingTaskId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggingTaskId(null);
    setDragOverStatus(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, status: TaskStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverStatus !== status) {
      setDragOverStatus(status);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetStatus: TaskStatus) => {
    e.preventDefault();
    const droppedId = e.dataTransfer.getData('text/plain') || draggingTaskId;
    setDraggingTaskId(null);
    setDragOverStatus(null);
    if (!droppedId) return;

    const currentTask = tasks.find((t) => t.id === droppedId);
    if (currentTask && currentTask.status !== targetStatus) {
      onMoveStatus(droppedId, targetStatus);
    }
  };

  return (
    <section
      aria-label="Bảng Kanban 4 trạng thái"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start"
    >
      {STATUS_COLUMNS.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.id);
        const isDropTarget = dragOverStatus === column.id;

        return (
          <div
            key={column.id}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={() => {
              if (dragOverStatus === column.id) setDragOverStatus(null);
            }}
            onDrop={(e) => handleDrop(e, column.id)}
            className={cn(
              'rounded-2xl border border-slate-200/90 bg-slate-50/80 flex flex-col min-h-[340px] transition-all',
              isDropTarget && column.dropRingClass,
            )}
          >
            {/* Column Header */}
            <div
              className={cn(
                'rounded-t-2xl border-b px-3.5 py-3 flex items-center justify-between gap-2',
                column.headerBgClass,
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={cn('h-2.5 w-2.5 rounded-full shrink-0', column.dotClass)} />
                  <h2 className="text-sm font-bold text-slate-900 truncate">
                    {column.label}
                  </h2>
                  <span
                    className={cn(
                      'inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-bold tabular-nums',
                      column.badgeClass,
                    )}
                  >
                    {columnTasks.length}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                  {column.shortDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onCreateInStatus(column.id)}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-colors cursor-pointer"
                title={`Thêm việc vào cột ${column.label}`}
                aria-label={`Thêm việc vào cột ${column.label}`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Cards list or Empty state */}
            <div className="p-3 space-y-2.5 flex-1">
              {columnTasks.length === 0 ? (
                <div className="h-48 rounded-xl border border-dashed border-slate-300/90 bg-white/60 px-4 py-6 flex flex-col items-center justify-center text-center">
                  <Inbox className="h-7 w-7 text-slate-300 mb-2" />
                  <p className="text-xs font-medium text-slate-600">
                    {hasActiveFilter
                      ? `Không có việc khớp bộ lọc ở cột "${column.label}"`
                      : `Chưa có công việc nào ở cột "${column.label}"`}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {hasActiveFilter
                      ? 'Thử xóa bộ lọc để xem toàn bộ công việc.'
                      : 'Kéo thả thẻ từ cột khác vào đây hoặc tạo việc mới.'}
                  </p>
                  {hasActiveFilter ? (
                    <button
                      type="button"
                      onClick={onClearFilters}
                      className="mt-3 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      Xóa bộ lọc
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onCreateInStatus(column.id)}
                      className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-medium text-indigo-700 hover:bg-indigo-50 hover:border-indigo-200 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Thêm việc mới
                    </button>
                  )}
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onSelect={onSelectTask}
                    onMoveStatus={onMoveStatus}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    isDragging={draggingTaskId === task.id}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
