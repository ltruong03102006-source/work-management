'use client';

import React, { useEffect, useState } from 'react';
import {
  Activity,
  CalendarCheck2,
  CheckCircle2,
  KanbanSquare,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Users,
  X,
} from 'lucide-react';
import { APP_NAME, TEAM_NAME } from '@/data/teamData';
import { useActiveTeamMembers } from '@/services/teamMemberService';
import { MemberAvatar } from '@/components/MemberAvatar';
import { cn } from '@/lib/utils';
import type { MemberId, NavView } from '@/types/task';

interface SidebarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  activeActorId: MemberId;
  onChangeActor: (memberId: MemberId) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  overdueCount: number;
  unassignedCount: number;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const SIDEBAR_STORAGE_KEY = 'redai_sidebar_collapsed_v1';

const NAV_ITEMS: Array<{
  id: NavView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'board', label: 'Bảng công việc', icon: KanbanSquare },
  { id: 'daily_report', label: 'Báo cáo hằng ngày', icon: CalendarCheck2 },
  { id: 'team_activity', label: 'Hoạt động team', icon: Activity },
  { id: 'members', label: 'Thành viên', icon: Users },
];

export function Sidebar({
  activeView,
  onSelectView,
  activeActorId,
  onChangeActor,
  isMobileOpen,
  onCloseMobile,
  overdueCount,
  unassignedCount,
  isCollapsed: controlledCollapsed,
  onToggleCollapse,
}: SidebarProps) {
  const members = useActiveTeamMembers();
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const isCollapsed = controlledCollapsed ?? internalCollapsed;

  useEffect(() => {
    if (controlledCollapsed !== undefined) return;
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === 'true') {
        setInternalCollapsed(true);
      }
    } catch {
      // Ignore storage read errors
    }
  }, [controlledCollapsed]);

  const toggleCollapsed = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
      return;
    }
    setInternalCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const renderContent = (compact: boolean) => (
    <div className="flex h-full flex-col bg-white border-r border-slate-200/90">
      {/* Brand + Team + Collapse Toggle */}
      <div
        className={cn(
          'border-b border-slate-100 flex items-center',
          compact ? 'flex-col gap-2 px-2 py-3.5' : 'justify-between px-4 py-4',
        )}
      >
        <div
          className={cn(
            'flex items-center gap-2.5 min-w-0',
            compact && 'justify-center',
          )}
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-base shadow-sm"
            title={`${APP_NAME} · ${TEAM_NAME}`}
          >
            R
          </div>
          {!compact && (
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold tracking-tight text-slate-900">
                  {APP_NAME}
                </span>
                <span className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700">
                  Team {members.length}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate">{TEAM_NAME}</p>
            </div>
          )}
        </div>

        {/* Desktop collapse/expand toggle */}
        <button
          type="button"
          onClick={toggleCollapsed}
          aria-expanded={!compact}
          aria-label={compact ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
          title={compact ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
          className="hidden lg:inline-flex items-center justify-center rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
        >
          {compact ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>

        {/* Mobile close drawer button */}
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          aria-label="Đóng thanh điều hướng"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation links */}
      <nav
        className={cn(
          'flex-1 py-4 space-y-1 overflow-y-auto',
          compact ? 'px-2' : 'px-3',
        )}
        aria-label="Điều hướng chính"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          const showOverdue = item.id === 'daily_report' && overdueCount > 0;
          const showUnassigned = item.id === 'board' && unassignedCount > 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectView(item.id);
                onCloseMobile();
              }}
              title={
                compact
                  ? `${item.label}${
                      showOverdue
                        ? ` (${overdueCount} trễ)`
                        : showUnassigned
                          ? ` (${unassignedCount} chưa giao)`
                          : ''
                    }`
                  : undefined
              }
              aria-label={item.label}
              className={cn(
                'relative w-full flex items-center rounded-xl text-sm font-medium transition-colors cursor-pointer',
                compact
                  ? 'justify-center px-2 py-2.5'
                  : 'justify-between gap-2.5 px-3 py-2.5',
                isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900',
              )}
            >
              <span
                className={cn(
                  'flex items-center min-w-0',
                  compact ? 'justify-center' : 'gap-2.5 truncate',
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0',
                    isActive ? 'text-indigo-600' : 'text-slate-400',
                  )}
                />
                {!compact && <span className="truncate">{item.label}</span>}
              </span>

              {!compact && showOverdue && (
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700 tabular-nums">
                  {overdueCount} trễ
                </span>
              )}
              {!compact && showUnassigned && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 tabular-nums">
                  {unassignedCount} chưa giao
                </span>
              )}

              {compact && (showOverdue || showUnassigned) && (
                <span
                  className={cn(
                    'absolute top-1.5 right-2 h-2 w-2 rounded-full',
                    showOverdue ? 'bg-rose-500' : 'bg-amber-500',
                  )}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Active user identity for shared board audit history */}
      <div
        className={cn(
          'border-t border-slate-100 bg-slate-50/70',
          compact ? 'p-2' : 'p-3.5',
        )}
      >
        {!compact && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Đang thao tác với tư cách
          </p>
        )}
        <div className={cn('space-y-1', compact && 'flex flex-col items-center')}>
          {members.map((member) => {
            const active = activeActorId === member.id;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => onChangeActor(member.id)}
                title={`Đang thao tác với tư cách: ${member.name}`}
                aria-label={`Thao tác với tư cách ${member.name}`}
                aria-pressed={active}
                className={cn(
                  'flex items-center rounded-lg transition-colors cursor-pointer',
                  compact
                    ? 'justify-center p-1.5'
                    : 'w-full justify-between px-2.5 py-1.5 text-left',
                  active
                    ? 'bg-white shadow-xs border border-indigo-200 text-slate-900'
                    : 'text-slate-600 hover:bg-white/80',
                )}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <MemberAvatar
                    memberId={member.id}
                    size="xs"
                    isSelected={compact && active}
                  />
                  {!compact && (
                    <span className="text-xs font-medium truncate">{member.name}</span>
                  )}
                </span>
                {!compact && active && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        style={{ width: isCollapsed ? 72 : 256 }}
        className="hidden lg:block shrink-0 h-full transition-[width] duration-200 ease-in-out"
      >
        {renderContent(isCollapsed)}
      </aside>

      {/* Mobile drawer (always expanded) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-xl">
            {renderContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
