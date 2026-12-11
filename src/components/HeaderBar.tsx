'use client';

import React from 'react';
import { CalendarDays, Menu, Plus, Search, Users, X } from 'lucide-react';
import { useActiveTeamMembers } from '@/services/teamMemberService';
import { MemberAvatar } from '@/components/MemberAvatar';
import { formatHeaderDateVi } from '@/lib/dateUtils';
import { cn } from '@/lib/utils';
import type { MemberId, NavView } from '@/types/task';

interface HeaderBarProps {
  activeView: NavView;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedAssignee: MemberId | 'all' | 'unassigned';
  onToggleMemberFilter: (memberId: MemberId) => void;
  onOpenCreateModal: () => void;
  onOpenMobileMenu: () => void;
}

const VIEW_TITLES: Record<NavView, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Tổng quan tiến độ, khối lượng công việc và hạn xử lý của cả nhóm',
  },
  board: {
    title: 'Bảng công việc',
    subtitle: 'Theo dõi việc cần làm, người phụ trách và tiến độ hằng ngày của nhóm',
  },
  daily_report: {
    title: 'Báo cáo hằng ngày',
    subtitle: 'Tổng hợp nhanh cho buổi họp đầu ngày của team 3 người',
  },
  team_activity: {
    title: 'Hoạt động team',
    subtitle: 'Lịch công việc theo ngày đến hạn và nhịp hoàn thành của nhóm',
  },
  members: {
    title: 'Thành viên nhóm',
    subtitle: 'Quản lý thành viên đang hoạt động, đã rời team và phân bổ công việc',
  },
};

export function HeaderBar({
  activeView,
  searchQuery,
  onSearchChange,
  selectedAssignee,
  onToggleMemberFilter,
  onOpenCreateModal,
  onOpenMobileMenu,
}: HeaderBarProps) {
  const members = useActiveTeamMembers();
  const { title, subtitle } = VIEW_TITLES[activeView];
  const todayLabel = formatHeaderDateVi();

  return (
    <header className="shrink-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/90">
      <div className="px-4 sm:px-6 py-3.5 flex flex-col gap-3">
        {/* Top row: Title, Date, Team Avatars, Primary CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className="lg:hidden inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Mở menu điều hướng"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {title}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 tabular-nums">
                  <CalendarDays className="h-3.5 w-3.5 text-indigo-600" />
                  {todayLabel}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 ml-auto">
            {/* All + team member avatars (quick filter) */}
            <div
              className="hidden sm:flex items-center gap-1 rounded-full bg-slate-100/90 p-1 border border-slate-200/80"
              title="Bấm vào ảnh đại diện để lọc nhanh việc của thành viên"
            >
              <button
                type="button"
                onClick={() => onToggleMemberFilter('all')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full pr-2.5 pl-0.5 py-0.5 text-xs font-medium transition-all cursor-pointer',
                  selectedAssignee === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:bg-white/70',
                )}
                aria-pressed={selectedAssignee === 'all'}
                title="Xem công việc của tất cả thành viên"
              >
                <span
                  className={cn(
                    'inline-flex h-7 w-7 items-center justify-center rounded-full shrink-0 select-none shadow-xs',
                    selectedAssignee === 'all'
                      ? 'bg-indigo-600 text-white ring-2 ring-offset-2 ring-indigo-300'
                      : 'bg-slate-600 text-white',
                  )}
                >
                  <Users className="h-3.5 w-3.5" />
                </span>
                <span>Tất cả</span>
              </button>

              {members.map((member) => {
                const isSelected = selectedAssignee === member.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => onToggleMemberFilter(member.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full pr-2 pl-0.5 py-0.5 text-xs font-medium transition-all cursor-pointer',
                      isSelected
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:bg-white/70',
                    )}
                    aria-pressed={isSelected}
                    title={`Lọc công việc của ${member.name}`}
                  >
                    <MemberAvatar
                      memberId={member.id}
                      size="sm"
                      isSelected={isSelected}
                    />
                    <span>{member.name}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenCreateModal}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800 transition-colors cursor-pointer shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Tạo công việc</span>
            </button>
          </div>
        </div>

        {/* Second row: Search + mobile member avatars */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm tên công việc, ghi chú chờ, nhãn loại..."
              aria-label="Tìm kiếm công việc"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-8 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Mobile member quick filter pills */}
          <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => onToggleMemberFilter('all')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-medium shrink-0',
                selectedAssignee === 'all'
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                  : 'border-slate-200 bg-white text-slate-700',
              )}
              aria-pressed={selectedAssignee === 'all'}
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white shrink-0">
                <Users className="h-3 w-3" />
              </span>
              <span>Tất cả</span>
            </button>

            {members.map((member) => {
              const isSelected = selectedAssignee === member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => onToggleMemberFilter(member.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-medium shrink-0',
                    isSelected
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                      : 'border-slate-200 bg-white text-slate-700',
                  )}
                >
                  <MemberAvatar memberId={member.id} size="xs" />
                  <span>{member.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
