'use client';

import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { PRIORITY_META, STATUS_COLUMNS } from '@/data/teamData';
import { useTeamMembers } from '@/services/teamMemberService';
import { cn } from '@/lib/utils';
import type { TaskFilters, TaskPriority, TaskStatus } from '@/types/task';

interface FilterBarProps {
  filters: TaskFilters;
  onChangeFilters: (next: TaskFilters) => void;
  totalCount: number;
  filteredCount: number;
}

export function FilterBar({
  filters,
  onChangeFilters,
  totalCount,
  filteredCount,
}: FilterBarProps) {
  const allMembers = useTeamMembers();
  const activeMembers = allMembers.filter((m) => m.isActive);
  const selectedLeftMember =
    filters.assigneeId !== 'all' && filters.assigneeId !== 'unassigned'
      ? allMembers.find((m) => m.id === filters.assigneeId && !m.isActive)
      : undefined;
  const hasActiveFilter =
    Boolean(filters.search.trim()) ||
    filters.assigneeId !== 'all' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.onlyOverdue ||
    filters.onlyDueToday;

  const clearAll = () => {
    onChangeFilters({
      search: '',
      assigneeId: 'all',
      status: 'all',
      priority: 'all',
      onlyOverdue: false,
      onlyDueToday: false,
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-2xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
          <Filter className="h-3.5 w-3.5" />
          Lọc nhanh:
        </span>

        {/* Assignee select */}
        <select
          aria-label="Lọc theo người phụ trách"
          value={filters.assigneeId}
          onChange={(e) =>
            onChangeFilters({
              ...filters,
              assigneeId: e.target.value as TaskFilters['assigneeId'],
            })
          }
          className="rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-400 focus:bg-white focus:outline-none cursor-pointer"
        >
          <option value="all">Tất cả thành viên</option>
          {activeMembers.map((m) => (
            <option key={m.id} value={m.id}>
              Phụ trách: {m.name}
            </option>
          ))}
          {selectedLeftMember && (
            <option value={selectedLeftMember.id}>
              Lịch sử: {selectedLeftMember.name} (đã rời team)
            </option>
          )}
          <option value="unassigned">Chưa phân công</option>
        </select>

        {/* Status select */}
        <select
          aria-label="Lọc theo trạng thái"
          value={filters.status}
          onChange={(e) =>
            onChangeFilters({
              ...filters,
              status: e.target.value as TaskStatus | 'all',
            })
          }
          className="rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-400 focus:bg-white focus:outline-none cursor-pointer"
        >
          <option value="all">Tất cả trạng thái</option>
          {STATUS_COLUMNS.map((col) => (
            <option key={col.id} value={col.id}>
              {col.label}
            </option>
          ))}
        </select>

        {/* Priority select */}
        <select
          aria-label="Lọc theo mức ưu tiên"
          value={filters.priority}
          onChange={(e) =>
            onChangeFilters({
              ...filters,
              priority: e.target.value as TaskPriority | 'all',
            })
          }
          className="rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-400 focus:bg-white focus:outline-none cursor-pointer"
        >
          <option value="all">Tất cả ưu tiên</option>
          {(Object.keys(PRIORITY_META) as TaskPriority[]).map((key) => (
            <option key={key} value={key}>
              Ưu tiên: {PRIORITY_META[key].label}
            </option>
          ))}
        </select>

        {/* Due today toggle */}
        <button
          type="button"
          onClick={() =>
            onChangeFilters({
              ...filters,
              onlyDueToday: !filters.onlyDueToday,
              onlyOverdue: !filters.onlyDueToday ? false : filters.onlyOverdue,
            })
          }
          className={cn(
            'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
            filters.onlyDueToday
              ? 'border-orange-300 bg-orange-50 text-orange-800'
              : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100',
          )}
          aria-pressed={filters.onlyDueToday}
        >
          Đến hạn hôm nay
        </button>

        {/* Overdue toggle */}
        <button
          type="button"
          onClick={() =>
            onChangeFilters({
              ...filters,
              onlyOverdue: !filters.onlyOverdue,
              onlyDueToday: !filters.onlyOverdue ? false : filters.onlyDueToday,
            })
          }
          className={cn(
            'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
            filters.onlyOverdue
              ? 'border-rose-300 bg-rose-50 text-rose-700'
              : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-slate-100',
          )}
          aria-pressed={filters.onlyOverdue}
        >
          Chỉ việc quá hạn
        </button>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <span className="text-xs text-slate-500 tabular-nums">
          Hiển thị <strong className="text-slate-800">{filteredCount}</strong>/{totalCount} việc
        </span>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Xóa lọc
          </button>
        )}
      </div>
    </div>
  );
}
