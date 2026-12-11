'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { ContributionHeatmap } from '@/components/activity/ContributionHeatmap';
import { DayActivityDrawer } from '@/components/activity/DayActivityDrawer';
import { TeamWorkCalendar } from '@/components/activity/TeamWorkCalendar';
import { getHoChiMinhCurrentYear } from '@/lib/dateUtils';
import {
  buildTeamActivitySummary,
  getAvailableActivityYears,
} from '@/lib/teamActivityMetrics';
import { useTeamMembers } from '@/services/teamMemberService';
import type { MemberId, Task, TaskStatus } from '@/types/task';

interface TeamActivityViewProps {
  tasks: Task[];
  selectedAssignee: MemberId | 'all' | 'unassigned';
  onClearMemberFilter?: () => void;
  isLoading?: boolean;
  loadError?: string | null;
  onRetryLoad?: () => void;
  onSelectTask: (task: Task) => void;
  onCreateTaskForDate?: (dateKey?: string) => void;
}

export function TeamActivityView({
  tasks,
  selectedAssignee,
  onClearMemberFilter,
  isLoading = false,
  loadError = null,
  onRetryLoad,
  onSelectTask,
  onCreateTaskForDate,
}: TeamActivityViewProps) {
  const members = useTeamMembers();
  const activeMembers = useMemo(
    () => members.filter((member) => member.isActive),
    [members],
  );

  const currentYear = getHoChiMinhCurrentYear();
  const availableYears = useMemo(
    () => getAvailableActivityYears(tasks, currentYear),
    [tasks, currentYear],
  );

  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [selectedHeatmapDateKey, setSelectedHeatmapDateKey] = useState<string | null>(
    null,
  );

  const heatmapMemberFilter: MemberId | 'all' =
    selectedAssignee === 'all' || selectedAssignee === 'unassigned'
      ? 'all'
      : selectedAssignee;

  // Clear heatmap drawer if switching years
  useEffect(() => {
    if (
      selectedHeatmapDateKey &&
      !selectedHeatmapDateKey.startsWith(`${selectedYear}-`)
    ) {
      setSelectedHeatmapDateKey(null);
    }
  }, [selectedYear, selectedHeatmapDateKey]);

  const selectedMember = useMemo(
    () =>
      heatmapMemberFilter === 'all'
        ? null
        : activeMembers.find((member) => member.id === heatmapMemberFilter) ??
          members.find((member) => member.id === heatmapMemberFilter) ??
          null,
    [activeMembers, members, heatmapMemberFilter],
  );

  const heatmapSummary = useMemo(
    () => buildTeamActivitySummary(tasks, members, selectedYear, heatmapMemberFilter),
    [tasks, members, selectedYear, heatmapMemberFilter],
  );

  const selectedHeatmapDay = selectedHeatmapDateKey
    ? heatmapSummary.daysByKey[selectedHeatmapDateKey] ?? null
    : null;

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse" aria-busy="true">
        <div className="h-20 rounded-2xl border border-slate-200 bg-white/80" />
        <div className="h-80 rounded-2xl border border-slate-200 bg-white/80" />
        <div className="h-32 rounded-2xl border border-slate-200 bg-white/80" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 text-center space-y-3">
        <AlertCircle className="h-8 w-8 text-rose-600 mx-auto" />
        <h2 className="text-base font-bold text-rose-900">
          Không thể tải dữ liệu Hoạt động team
        </h2>
        <p className="text-xs sm:text-sm text-rose-700 max-w-md mx-auto">
          {loadError}
        </p>
        {onRetryLoad && (
          <button
            type="button"
            onClick={onRetryLoad}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Thử lại
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 1. Primary area: Team Work Calendar + Unscheduled Tasks ("Chưa có hạn") */}
      <TeamWorkCalendar
        tasks={tasks}
        memberFilter={selectedAssignee}
        onClearMemberFilter={onClearMemberFilter}
        statusFilter={statusFilter}
        onChangeStatusFilter={setStatusFilter}
        onSelectTask={onSelectTask}
        onCreateTaskForDate={onCreateTaskForDate}
      />

      {/* 2. Secondary area: Compact Activity Heatmap below calendar */}
      <ContributionHeatmap
        summary={heatmapSummary}
        selectedDateKey={selectedHeatmapDateKey}
        selectedMemberName={selectedMember ? selectedMember.name : null}
        availableYears={availableYears}
        selectedYear={selectedYear}
        onChangeYear={setSelectedYear}
        onSelectDay={(day) => setSelectedHeatmapDateKey(day.dateKey)}
      />

      {/* Heatmap Day Activity Drawer */}
      <DayActivityDrawer
        day={selectedHeatmapDay}
        selectedMemberName={selectedMember ? selectedMember.name : null}
        onClose={() => setSelectedHeatmapDateKey(null)}
        onSelectTask={onSelectTask}
      />
    </div>
  );
}
