'use client';

import React from 'react';
import { Database, Download, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useActiveTeamMembers } from '@/services/teamMemberService';
import { FilterBar } from '@/components/FilterBar';
import { MemberAvatar } from '@/components/MemberAvatar';
import { cn } from '@/lib/utils';
import type { MemberId, Task, TaskFilters } from '@/types/task';

interface SettingsViewProps {
  tasks: Task[];
  filters: TaskFilters;
  onChangeFilters: (next: TaskFilters) => void;
  filteredCount: number;
  activeActorId: MemberId;
  onChangeActor: (actorId: MemberId) => void;
  onResetSampleData: () => void;
  onBackToBoard: () => void;
}

export function SettingsView({
  tasks,
  filters,
  onChangeFilters,
  filteredCount,
  activeActorId,
  onChangeActor,
  onResetSampleData,
  onBackToBoard,
}: SettingsViewProps) {
  const members = useActiveTeamMembers();
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'redai-cong-viec-team.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Bộ lọc bảng công việc
            </h2>
          </div>
          <button
            type="button"
            onClick={onBackToBoard}
            className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
          >
            Áp dụng & về Bảng công việc
          </button>
        </div>

        <FilterBar
          filters={filters}
          onChangeFilters={onChangeFilters}
          totalCount={tasks.length}
          filteredCount={filteredCount}
        />
      </section>

      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-3">
        <h2 className="text-sm font-bold text-slate-900">
          Người đang thao tác mặc định (ghi vào lịch sử sửa)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {members.map((member) => {
            const active = activeActorId === member.id;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => onChangeActor(member.id)}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer',
                  active
                    ? 'border-indigo-400 bg-indigo-50/70'
                    : 'border-slate-200 hover:bg-slate-50',
                )}
              >
                <MemberAvatar memberId={member.id} size="md" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900">
                    {member.name}
                  </div>
                  <div className="text-xs text-slate-500 truncate">{member.role}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-3">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-slate-600" />
          <h2 className="text-sm font-bold text-slate-900">
            Dữ liệu mẫu & Lưu trữ cục bộ
          </h2>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Hiện tại giao diện đang dùng dữ liệu mẫu và lưu thay đổi trên trình duyệt (
          <code className="rounded bg-slate-100 px-1 py-0.5">localStorage</code>) thông
          qua lớp <code className="rounded bg-slate-100 px-1 py-0.5">taskService</code> để
          dễ dàng nối với database hoặc API Redai về sau.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={onResetSampleData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Khôi phục dữ liệu mẫu ban đầu
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Tải về JSON công việc
          </button>
        </div>
      </section>
    </div>
  );
}
