'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CalendarClock,
  CalendarRange,
  CheckCircle2,
  Clock3,
  FolderKanban,
  FolderOpen,
  Plus,
  RefreshCw,
  RotateCcw,
  UserPlus,
  Users,
} from 'lucide-react';
import { StatusByMemberChart } from '@/components/dashboard/StatusByMemberChart';
import { CompletionTrendChart } from '@/components/dashboard/CompletionTrendChart';
import {
  formatDateTimeVi,
  formatDateVi,
  getLocalDateString,
  isDueToday,
  isOverdue,
} from '@/lib/dateUtils';
import {
  buildCompletionTrendData,
  buildStatusByMemberData,
  computeDashboardKpis,
  filterTasksByMemberSelection,
  getHoChiMinhDateString,
  resolveDateRangeBounds,
  type DateRangePreset,
} from '@/lib/dashboardMetrics';
import { STATUS_LABELS } from '@/data/teamData';
import { MemberAvatarGroup } from '@/components/MemberAvatar';
import { cn } from '@/lib/utils';
import { useActiveTeamMembers } from '@/services/teamMemberService';
import {
  fetchTeamSummarySnapshot,
  type TeamSummarySnapshot,
} from '@/services/teamSummaryService';
import type { MemberId, Task, TaskFilters } from '@/types/task';

interface DashboardViewProps {
  tasks: Task[];
  memberFilter?: MemberId | 'all' | 'unassigned';
  onChangeMemberFilter?: (member: MemberId | 'all' | 'unassigned') => void;
  loadError?: string | null;
  onRetryLoad?: () => void;
  onOpenCreateModal: () => void;
  onNavigateToBoard: (filterPatch?: Partial<TaskFilters>) => void;
  onSelectTask?: (task: Task) => void;
}

const PRESET_OPTIONS: Array<{ id: DateRangePreset; label: string }> = [
  { id: '7d', label: '7 ngày' },
  { id: '30d', label: '30 ngày' },
  { id: 'this_month', label: 'Tháng này' },
  { id: 'this_year', label: 'Năm nay' },
  { id: 'custom', label: 'Tùy chọn' },
];

type AttentionTab = 'overdue' | 'due_today' | 'waiting' | 'unassigned';

export function DashboardView({
  tasks,
  memberFilter: controlledMemberFilter,
  onChangeMemberFilter,
  loadError = null,
  onRetryLoad,
  onOpenCreateModal,
  onNavigateToBoard,
  onSelectTask,
}: DashboardViewProps) {
  const activeMembers = useActiveTeamMembers();
  const [rangePreset, setRangePreset] = useState<DateRangePreset>('30d');
  const [customStart, setCustomStart] = useState<string>(() => getLocalDateString(-6));
  const [customEnd, setCustomEnd] = useState<string>(() => getLocalDateString(0));
  const [internalMemberFilter, setInternalMemberFilter] = useState<
    MemberId | 'all' | 'unassigned'
  >('all');
  const memberFilter = controlledMemberFilter ?? internalMemberFilter;
  const setMemberFilter = (next: MemberId | 'all' | 'unassigned') => {
    if (onChangeMemberFilter) onChangeMemberFilter(next);
    else setInternalMemberFilter(next);
  };
  const [attentionTab, setAttentionTab] = useState<AttentionTab>('overdue');
  const [qlcvSnapshot, setQlcvSnapshot] = useState<TeamSummarySnapshot | null>(null);
  const [qlcvSyncError, setQlcvSyncError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchTeamSummarySnapshot({ forceRefresh: false })
      .then((snap) => {
        if (!cancelled) {
          setQlcvSnapshot(snap);
          setQlcvSyncError(null);
        }
      })
      .catch((err: any) => {
        if (!cancelled) {
          setQlcvSyncError(err?.message ? String(err.message) : 'Không thể đọc snapshot QLCV');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const bounds = useMemo(
    () => resolveDateRangeBounds(rangePreset, customStart, customEnd),
    [rangePreset, customStart, customEnd],
  );

  const scopedTasks = useMemo(
    () => filterTasksByMemberSelection(tasks, memberFilter),
    [tasks, memberFilter],
  );

  const kpis = useMemo(
    () => computeDashboardKpis(scopedTasks, bounds),
    [scopedTasks, bounds],
  );

  const statusByMemberData = useMemo(
    () => buildStatusByMemberData(tasks, activeMembers, memberFilter, bounds),
    [tasks, activeMembers, memberFilter, bounds],
  );

  const completionTrend = useMemo(
    () => buildCompletionTrendData(scopedTasks, bounds),
    [scopedTasks, bounds],
  );

  const attentionLists = useMemo(() => {
    const todayHcm = getHoChiMinhDateString();
    return {
      overdue: scopedTasks.filter((t) => isOverdue(t, todayHcm)),
      due_today: scopedTasks.filter((t) => isDueToday(t, todayHcm)),
      waiting: scopedTasks.filter((t) => t.status === 'waiting'),
      unassigned: scopedTasks.filter(
        (t) => t.status !== 'done' && t.assigneeIds.length === 0,
      ),
    };
  }, [scopedTasks]);

  const lastUpdatedLabel = useMemo(() => {
    if (tasks.length === 0) return formatDateTimeVi(new Date().toISOString());
    const latestIso = tasks.reduce(
      (latest, task) => (task.updatedAt > latest ? task.updatedAt : latest),
      tasks[0].updatedAt,
    );
    return formatDateTimeVi(latestIso);
  }, [tasks]);

  const hasNonDefaultFilters = rangePreset !== '30d' || memberFilter !== 'all';

  if (loadError) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 text-center space-y-3">
        <AlertCircle className="h-8 w-8 text-rose-600 mx-auto" />
        <h2 className="text-base font-bold text-rose-900">
          Không thể tải dữ liệu Dashboard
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

  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 sm:p-12 text-center space-y-3">
        <FolderOpen className="h-10 w-10 text-slate-300 mx-auto" />
        <h2 className="text-base font-bold text-slate-900">
          Chưa có công việc nào để thống kê
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Hãy tạo công việc đầu tiên cho team để Dashboard tổng hợp tiến độ, khối lượng và hạn xử lý.
        </p>
        <button
          type="button"
          onClick={onOpenCreateModal}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Tạo công việc đầu tiên
        </button>
      </div>
    );
  }

  const kpiCards = [
    {
      id: 'open',
      label: 'Công việc đang mở',
      value: kpis.openCount,
      hint: 'Cần làm + Đang làm + Đang chờ',
      icon: FolderOpen,
      iconClass: 'bg-indigo-50 text-indigo-700',
      valueClass: 'text-slate-900',
      borderClass: 'border-slate-200/90 hover:border-indigo-300',
      onClick: () =>
        onNavigateToBoard({
          assigneeId: memberFilter,
          status: 'all',
          onlyOverdue: false,
          onlyDueToday: false,
        }),
    },
    {
      id: 'completed',
      label: 'Hoàn thành trong khoảng',
      value: kpis.completedInRange,
      hint: bounds.label,
      icon: CheckCircle2,
      iconClass: 'bg-emerald-50 text-emerald-700',
      valueClass: 'text-emerald-700',
      borderClass: 'border-emerald-200/80 hover:border-emerald-300',
      onClick: () =>
        onNavigateToBoard({
          assigneeId: memberFilter,
          status: 'done',
          onlyOverdue: false,
          onlyDueToday: false,
        }),
    },
    {
      id: 'overdue',
      label: 'Quá hạn hiện tại',
      value: kpis.overdueCount,
      hint: 'Hạn trước hôm nay, chưa xong',
      icon: AlertTriangle,
      iconClass: 'bg-rose-50 text-rose-700',
      valueClass: kpis.overdueCount > 0 ? 'text-rose-700' : 'text-slate-900',
      borderClass:
        kpis.overdueCount > 0
          ? 'border-rose-200 bg-rose-50/30 hover:border-rose-300'
          : 'border-slate-200/90 hover:border-slate-300',
      onClick: () =>
        onNavigateToBoard({
          assigneeId: memberFilter,
          status: 'all',
          onlyOverdue: true,
          onlyDueToday: false,
        }),
    },
    {
      id: 'waiting',
      label: 'Đang chờ',
      value: kpis.waitingCount,
      hint: 'Trạng thái Đang chờ phản hồi',
      icon: Clock3,
      iconClass: 'bg-amber-50 text-amber-700',
      valueClass: 'text-amber-700',
      borderClass: 'border-amber-200/80 hover:border-amber-300',
      onClick: () =>
        onNavigateToBoard({
          assigneeId: memberFilter,
          status: 'waiting',
          onlyOverdue: false,
          onlyDueToday: false,
        }),
    },
    {
      id: 'unassigned',
      label: 'Chưa phân công',
      value: kpis.unassignedCount,
      hint: 'Việc đang mở chưa có người nhận',
      icon: UserPlus,
      iconClass: 'bg-slate-100 text-slate-700',
      valueClass: kpis.unassignedCount > 0 ? 'text-amber-800' : 'text-slate-900',
      borderClass: 'border-slate-200/90 hover:border-amber-300',
      onClick: () =>
        onNavigateToBoard({
          assigneeId: 'unassigned',
          status: 'all',
          onlyOverdue: false,
          onlyDueToday: false,
        }),
    },
  ];

  return (
    <div className="space-y-5">
      <section
        aria-label="Bộ lọc Dashboard"
        className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 mr-1">
              <CalendarRange className="h-4 w-4 text-indigo-600" />
              Khoảng thời gian:
            </span>
            <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-0.5">
              {PRESET_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRangePreset(opt.id)}
                  className={cn(
                    'rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer',
                    rangePreset === opt.id
                      ? 'bg-white text-indigo-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900',
                  )}
                  aria-pressed={rangePreset === opt.id}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() =>
                setMemberFilter(memberFilter === 'unassigned' ? 'all' : 'unassigned')
              }
              aria-pressed={memberFilter === 'unassigned'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                memberFilter === 'unassigned'
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
              )}
            >
              <UserPlus className="h-3.5 w-3.5" />
              Chưa phân công
            </button>

            {hasNonDefaultFilters && (
              <button
                type="button"
                onClick={() => {
                  setRangePreset('30d');
                  setMemberFilter('all');
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Mặc định
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
          {rangePreset === 'custom' ? (
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5">
                <span>Từ ngày:</span>
                <input
                  type="date"
                  aria-label="Từ ngày"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-800"
                />
              </label>
              <label className="inline-flex items-center gap-1.5">
                <span>Đến ngày:</span>
                <input
                  type="date"
                  aria-label="Đến ngày"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-800"
                />
              </label>
            </div>
          ) : (
            <span className="tabular-nums">
              Đang xem: <strong className="text-slate-700">{bounds.label}</strong>
            </span>
          )}

          <span className="tabular-nums ml-auto">
            Cập nhật dữ liệu: <strong className="text-slate-700">{lastUpdatedLabel}</strong>
          </span>
        </div>
      </section>

      <section
        aria-label="Chỉ số tổng quan Dashboard"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
      >
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={card.onClick}
              className={cn(
                'text-left rounded-2xl border bg-white p-3.5 sm:p-4 shadow-2xs transition-all cursor-pointer',
                card.borderClass,
              )}
              title="Nhấn để mở Bảng công việc đã lọc"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600 leading-snug">
                  {card.label}
                </span>
                <span
                  className={cn(
                    'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                    card.iconClass,
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className={cn('mt-2 text-2xl font-bold tabular-nums', card.valueClass)}>
                {card.value}
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 truncate">{card.hint}</p>
            </button>
          );
        })}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <StatusByMemberChart
          data={statusByMemberData}
          onDrillDown={({ assigneeId, status }) =>
            onNavigateToBoard({
              assigneeId,
              status: status ?? 'all',
              onlyOverdue: false,
            })
          }
        />

        <CompletionTrendChart
          points={completionTrend.points}
          granularity={completionTrend.granularity}
          rangeLabel={bounds.label}
          onSelectTask={onSelectTask}
        />
      </div>

      {/* Attention task list */}
      <section
        aria-label="Danh sách công việc cần chú ý"
        className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Công việc cần chú ý
            </h2>
            <p className="text-xs text-slate-500">
              Bấm vào công việc để mở chi tiết và xử lý nhanh
            </p>
          </div>
          <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-0.5">
            {(
              [
                { id: 'overdue', label: 'Quá hạn', count: attentionLists.overdue.length },
                { id: 'due_today', label: 'Đến hạn hôm nay', count: attentionLists.due_today.length },
                { id: 'waiting', label: 'Đang chờ', count: attentionLists.waiting.length },
                { id: 'unassigned', label: 'Chưa phân công', count: attentionLists.unassigned.length },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAttentionTab(tab.id)}
                className={cn(
                  'rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer tabular-nums',
                  attentionTab === tab.id
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900',
                )}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {attentionLists[attentionTab].length === 0 ? (
          <p className="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-500">
            Không có công việc nào trong nhóm này.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 overflow-hidden">
            {attentionLists[attentionTab].slice(0, 8).map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  onClick={() => onSelectTask?.(task)}
                  className="w-full text-left px-3.5 py-2.5 bg-white hover:bg-indigo-50/30 transition-colors flex flex-wrap items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                      {task.title}
                    </div>
                    <div className="mt-1">
                      <MemberAvatarGroup assigneeIds={task.assigneeIds} size="xs" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs tabular-nums shrink-0">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                      {STATUS_LABELS[task.status]}
                    </span>
                    <span
                      className={cn(
                        'text-[11px]',
                        isOverdue(task) ? 'font-semibold text-rose-600' : 'text-slate-500',
                      )}
                    >
                      Hạn: {formatDateVi(task.dueDate)}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {qlcvSnapshot && (
        <section
          aria-label="Tổng hợp đồng bộ QLCV đa bảng từ Agent"
          className="rounded-2xl border border-indigo-200/80 bg-white p-4 sm:p-5 shadow-2xs space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <FolderKanban className="h-4 w-4 text-indigo-600 shrink-0" />
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  Tổng hợp dữ liệu bảng Quản lý công việc
                </h2>
                <p className="text-xs text-slate-500">
                  Đọc trực tiếp từ các bảng thuộc danh mục Quản lý công việc (kanban_tasks, teams, users)
                </p>
              </div>
            </div>
            <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 tabular-nums shrink-0">
              Mốc {qlcvSnapshot.todayYmd}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
            <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/50 p-2.5">
              <div className="text-lg font-bold text-indigo-700 tabular-nums">
                {qlcvSnapshot.totalProjectsCount}
              </div>
              <div className="text-[11px] text-indigo-900">Nhóm (Teams)</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
              <div className="text-lg font-bold text-slate-900 tabular-nums">
                {qlcvSnapshot.latestSyncedReport?.totalTasks ?? qlcvSnapshot.totalTaskRecordsAcross4Tables}
              </div>
              <div className="text-[11px] text-slate-700">Tổng nhiệm vụ</div>
            </div>
            <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/60 p-2.5">
              <div className="text-lg font-bold text-emerald-700 tabular-nums">
                {qlcvSnapshot.latestSyncedReport?.completedCount ??
                  qlcvSnapshot.tables.filter((t) => t.recordKind === 'task').reduce((a, t) => a + t.completedCount, 0)}
              </div>
              <div className="text-[11px] text-emerald-800">Hoàn thành</div>
            </div>
            <div className="rounded-xl border border-blue-200/70 bg-blue-50/60 p-2.5">
              <div className="text-lg font-bold text-blue-700 tabular-nums">
                {qlcvSnapshot.latestSyncedReport?.inProgressCount ??
                  qlcvSnapshot.tables.filter((t) => t.recordKind === 'task').reduce((a, t) => a + t.inProgressCount, 0)}
              </div>
              <div className="text-[11px] text-blue-800">Đang thực hiện</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
              <div className="text-lg font-bold text-slate-700 tabular-nums">
                {qlcvSnapshot.latestSyncedReport?.notStartedCount ??
                  qlcvSnapshot.tables.filter((t) => t.recordKind === 'task').reduce((a, t) => a + t.notStartedCount, 0)}
              </div>
              <div className="text-[11px] text-slate-700">Chưa bắt đầu</div>
            </div>
            <div className="rounded-xl border border-amber-200/70 bg-amber-50/70 p-2.5">
              <div className="text-lg font-bold text-amber-800 tabular-nums">
                {qlcvSnapshot.latestSyncedReport?.waitingOrStalledCount ??
                  qlcvSnapshot.tables.filter((t) => t.recordKind === 'task').reduce((a, t) => a + t.waitingOrStalledCount, 0)}
              </div>
              <div className="text-[11px] text-amber-900">Hoãn / Đình trệ</div>
            </div>
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-2.5">
              <div className="text-lg font-bold text-rose-700 tabular-nums">
                {qlcvSnapshot.latestSyncedReport?.overdueCount ?? qlcvSnapshot.overdueRecords.length}
              </div>
              <div className="text-[11px] text-rose-800">Quá hạn</div>
            </div>
            <div className="rounded-xl border border-orange-200/80 bg-orange-50/70 p-2.5">
              <div className="text-lg font-bold text-orange-700 tabular-nums">
                {qlcvSnapshot.latestSyncedReport?.dueSoonCount ??
                  qlcvSnapshot.dueTodayRecords.length + qlcvSnapshot.dueTomorrowRecords.length}
              </div>
              <div className="text-[11px] text-orange-800">Sắp đến hạn</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <CalendarClock className="h-3.5 w-3.5 text-orange-600" />
                  Sắp đến hạn (hôm nay / trước 1 ngày) &amp; Quá hạn
                </span>
                <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                  {qlcvSnapshot.upcomingDeadlineRecords.length} việc
                </span>
              </div>
              {qlcvSnapshot.upcomingDeadlineRecords.length === 0 ? (
                <p className="text-xs text-slate-500">Không có việc quá hạn hoặc sắp đến hạn.</p>
              ) : (
                <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {qlcvSnapshot.upcomingDeadlineRecords.map((rec) => (
                    <li
                      key={`dash-up-${rec.sourceTable}-${rec.id}`}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 truncate">{rec.title}</div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {rec.assignee} · {rec.rawStatus} · {rec.sourceTable}
                        </div>
                      </div>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0 tabular-nums',
                          rec.isOverdue
                            ? 'bg-rose-100 text-rose-700'
                            : rec.isDueToday
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-amber-100 text-amber-800',
                        )}
                      >
                        {rec.isOverdue
                          ? `Quá hạn ${rec.deadline}`
                          : rec.isDueToday
                            ? `Hôm nay ${rec.deadline}`
                            : `Còn 1 ngày (${rec.deadline})`}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Users className="h-3.5 w-3.5 text-indigo-600" />
                  Tiến độ theo thành viên &amp; Nhóm
                </span>
                <span className="text-[11px] text-slate-500">
                  {qlcvSnapshot.projects.length} nhóm
                </span>
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {qlcvSnapshot.memberProgress.slice(0, 6).map((m) => (
                  <div
                    key={`dash-mem-${m.member}`}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 truncate">{m.member}</span>
                      <span className="text-[11px] font-bold text-indigo-700 tabular-nums">
                        {m.completionPercent}% ({m.completedCount}/{m.totalTasks})
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${m.completionPercent}%` }}
                      />
                    </div>
                  </div>
                ))}
                {qlcvSnapshot.projects.map((p) => (
                  <div
                    key={`dash-proj-${p.projectId}`}
                    className="rounded-lg border border-indigo-100 bg-indigo-50/40 px-2.5 py-1.5 text-xs flex items-center justify-between gap-2"
                  >
                    <span className="font-semibold text-indigo-950 truncate">
                      Nhóm: {p.projectName}
                    </span>
                    <span className="text-[11px] font-bold text-indigo-700 tabular-nums shrink-0">
                      {p.calculatedProgressPercent}% ({p.completedTaskCount}/{p.linkedTaskCount})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {qlcvSnapshot.latestSyncedReport?.summaryText && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 whitespace-pre-line">
              <div className="font-bold text-slate-900 mb-1">Báo cáo tổng hợp đồng bộ:</div>
              {qlcvSnapshot.latestSyncedReport.summaryText}
            </div>
          )}
        </section>
      )}

      {qlcvSyncError && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2 text-xs text-amber-800">
          Không thể tải phần tổng hợp đa bảng QLCV: {qlcvSyncError}
        </div>
      )}
    </div>
  );
}
