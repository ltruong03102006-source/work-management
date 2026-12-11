'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Database,
  FolderKanban,
  HelpCircle,
  Layers,
  ListChecks,
  RefreshCw,
  Search,
  ShieldCheck,
  UserX,
  Users,
} from 'lucide-react';
import {
  QLCV_SOURCE_TABLES,
  fetchTeamSummarySnapshot,
  type NormalizedRecord,
  type QlcvSourceTable,
  type TableSummary,
  type TeamSummarySnapshot,
} from '@/services/teamSummaryService';
import { cn } from '@/lib/utils';

type QuickQuestionId =
  | 'overview_all'
  | 'upcoming_deadlines'
  | 'member_progress'
  | 'top_member'
  | 'overdue_tasks'
  | 'stalled_or_unassigned'
  | 'project_progress';

const QUICK_QUESTIONS: Array<{ id: QuickQuestionId; label: string }> = [
  { id: 'overview_all', label: 'Tổng hợp toàn bộ công việc trong nhóm' },
  { id: 'upcoming_deadlines', label: 'Việc nào sắp đến hạn (1 ngày / hôm nay)?' },
  { id: 'member_progress', label: 'Tiến độ công việc theo từng thành viên' },
  { id: 'top_member', label: 'Thành viên nào đang có nhiều task nhất?' },
  { id: 'overdue_tasks', label: 'Có bao nhiêu task quá hạn?' },
  { id: 'stalled_or_unassigned', label: 'Việc nào đang đình trệ hoặc chưa phân công?' },
  { id: 'project_progress', label: 'Tóm tắt tiến độ dự án hiện tại' },
];

const CATEGORY_BADGES: Record<NormalizedRecord['category'], { label: string; cls: string }> = {
  completed: { label: 'Hoàn thành', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  in_progress: { label: 'Đang thực hiện', cls: 'bg-blue-50 text-blue-700 border-blue-200' },
  not_started: { label: 'Chưa bắt đầu', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  waiting_or_stalled: {
    label: 'Chờ / Hoãn / Đình trệ',
    cls: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  empty: { label: 'Trống trạng thái', cls: 'bg-zinc-100 text-zinc-700 border-zinc-200' },
};

function formatClockVi(isoString: string): string {
  try {
    return new Date(isoString).toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return isoString;
  }
}

export function TeamTaskSummaryView() {
  const [snapshot, setSnapshot] = useState<TeamSummarySnapshot | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fatalError, setFatalError] = useState<string | null>(null);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<'all' | QlcvSourceTable>('all');
  const [selectedQuestion, setSelectedQuestion] = useState<QuickQuestionId>('overview_all');
  const [searchKeyword, setSearchKeyword] = useState('');

  const loadData = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    setFatalError(null);
    setRefreshError(null);
    try {
      const data = await fetchTeamSummarySnapshot({ forceRefresh });
      setSnapshot(data);
    } catch (err: any) {
      const msg = err?.message ? String(err.message) : 'Không thể tải dữ liệu từ RedAI Database';
      setSnapshot((prev) => {
        if (prev) {
          setRefreshError(msg);
          return prev;
        }
        setFatalError(msg);
        return null;
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);
  }, [loadData]);

  const visibleTables: TableSummary[] = useMemo(() => {
    if (!snapshot) return [];
    if (selectedSource === 'all') return snapshot.tables;
    return snapshot.tables.filter((t) => t.tableName === selectedSource);
  }, [snapshot, selectedSource]);

  const filteredAttentionRecords = useMemo(() => {
    if (!snapshot) return [];
    const kw = searchKeyword.trim().toLowerCase();
    return snapshot.attentionRecords.filter((rec) => {
      if (selectedSource !== 'all' && rec.sourceTable !== selectedSource) return false;
      if (!kw) return true;
      const hay = [rec.title, rec.sourceTable, rec.assignee, rec.rawStatus, rec.note ?? '', rec.id]
        .join(' ')
        .toLowerCase();
      return hay.includes(kw);
    });
  }, [snapshot, selectedSource, searchKeyword]);

  const filteredAllRecords = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    const list: NormalizedRecord[] = [];
    for (const tbl of visibleTables) {
      for (const rec of tbl.records) {
        if (!kw) {
          list.push(rec);
          continue;
        }
        const hay = [
          rec.title,
          rec.sourceTable,
          rec.assignee,
          rec.rawStatus,
          rec.priority,
          rec.note ?? '',
          rec.id,
        ]
          .join(' ')
          .toLowerCase();
        if (hay.includes(kw)) list.push(rec);
      }
    }
    return list;
  }, [visibleTables, searchKeyword]);

  if (isLoading && !snapshot) {
    return (
      <div className="space-y-4 animate-pulse" aria-busy="true">
        <div className="h-28 rounded-2xl border border-slate-200 bg-white" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-44 rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      </div>
    );
  }

  if (fatalError && !snapshot) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900 space-y-3">
        <div className="flex items-center gap-2 font-semibold">
          <AlertCircle className="h-5 w-5 text-rose-600" />
          <span>Lỗi truy xuất dữ liệu RedAI Database</span>
        </div>
        <p className="text-sm text-rose-800">{fatalError}</p>
        <button
          type="button"
          onClick={() => loadData(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Thử lại</span>
        </button>
      </div>
    );
  }

  if (!snapshot) return null;

  const failedTables = snapshot.tables.filter((t) => Boolean(t.error));

  return (
    <div className="space-y-6">
      {/* Cảnh báo lỗi một phần hoặc làm mới thất bại */}
      {(refreshError || snapshot.hasAnyError) && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold">
                {refreshError
                  ? `Không thể làm mới dữ liệu: ${refreshError}`
                  : `Có ${failedTables.length}/5 bảng gặp lỗi truy vấn: ${failedTables.map((t) => t.tableName).join(', ')}`}
              </p>
              <p className="text-xs text-amber-800">
                Các bảng còn lại vẫn giữ nguyên dữ liệu thật. Nhấn Thử lại để truy vấn lại.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => loadData(true)}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer shrink-0"
          >
            <RefreshCw className={cn('h-3.5 w-3.5', isLoading && 'animate-spin')} />
            <span>Thử lại</span>
          </button>
        </div>
      )}

      {/* Banner thông tin nguồn dữ liệu & nút làm mới */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                {snapshot.latestSyncedReport
                  ? `Đồng bộ Agent (${snapshot.latestSyncedReport.syncStatus})`
                  : 'Đồng bộ đa bảng Database'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                <Database className="h-3.5 w-3.5" />
                5 nguồn bảng độc lập · Mốc {snapshot.todayYmd}
              </span>
              {snapshot.latestSyncedReport?.syncedAtIso && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                  Đồng bộ lúc {formatClockVi(snapshot.latestSyncedReport.syncedAtIso)}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                Kiểm tra trùng: {snapshot.duplicateAudit.duplicateIdCount} trùng ID ·{' '}
                {snapshot.duplicateAudit.duplicateTitleCount} trùng tiêu đề
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Dữ liệu được đọc trực tiếp qua <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">listRecords</code> &{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">countRecords</code>. Bảng dự án{' '}
              <strong>QLCV - Dự án</strong> và 4 bảng công việc (<strong>kanban_tasks</strong>, <strong>QLCV - Nhiệm vụ</strong>,{' '}
              <strong>Quản lý công việc</strong>, <strong>Danh sách công việc</strong>) được tách riêng hoàn toàn để tránh cộng trùng.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-1 shrink-0">
            <button
              type="button"
              onClick={() => loadData(true)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={cn('h-3.5 w-3.5', isLoading && 'animate-spin')} />
              <span>{isLoading ? 'Đang làm mới...' : 'Làm mới dữ liệu'}</span>
            </button>
            <span className="text-[11px] text-slate-500 tabular-nums">
              Cập nhật lúc {formatClockVi(snapshot.fetchedAtIso)}
              {snapshot.fromCache ? ' (từ cache 30s)' : ''}
            </span>
          </div>
        </div>

        {/* Phân biệt rõ Tổng bản ghi / Tổng dự án / Tổng công việc 4 bảng */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="text-xs font-semibold text-slate-600">Tổng số bản ghi (5 bảng)</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {snapshot.totalRecordsAll5Tables}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Bao gồm {snapshot.totalProjectsCount} dự án + {snapshot.totalTaskRecordsAcross4Tables} bản ghi công việc
            </div>
          </div>

          <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-3.5">
            <div className="text-xs font-semibold text-indigo-800">Tổng số dự án (QLCV - Dự án)</div>
            <div className="mt-1 text-2xl font-bold text-indigo-700 tabular-nums">
              {snapshot.totalProjectsCount}
            </div>
            <div className="text-[11px] text-indigo-700/80 mt-0.5">
              Danh mục dự án riêng, không gộp vào đếm task
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
            <div className="text-xs font-semibold text-emerald-800">
              Tổng bản ghi công việc (4 bảng task)
            </div>
            <div className="mt-1 text-2xl font-bold text-emerald-700 tabular-nums">
              {snapshot.totalTaskRecordsAcross4Tables}
            </div>
            <div className="text-[11px] text-emerald-800/80 mt-0.5">
              Tách 4 nguồn độc lập, không tự hợp nhất khi chưa có khóa chung
            </div>
          </div>
        </div>

        {/* Bộ lọc theo nguồn bảng & tìm kiếm */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSource('all')}
              className={cn(
                'rounded-lg px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer',
                selectedSource === 'all'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100',
              )}
            >
              Tất cả 5 bảng
            </button>
            {QLCV_SOURCE_TABLES.map((tbl) => {
              const found = snapshot.tables.find((x) => x.tableName === tbl);
              const count = found?.countFromApi ?? found?.loadedCount ?? 0;
              return (
                <button
                  key={tbl}
                  type="button"
                  onClick={() => setSelectedSource(tbl)}
                  className={cn(
                    'rounded-lg px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer',
                    selectedSource === tbl
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100',
                  )}
                >
                  {tbl} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Lọc theo tên việc, người, trạng thái, ID..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-indigo-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Câu hỏi tra cứu nhanh */}
      <section className="rounded-2xl border border-indigo-200/80 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-indigo-600 shrink-0" />
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Tra cứu nhanh theo câu hỏi nghiệp vụ (Dữ liệu thật)
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setSelectedQuestion(q.id)}
              className={cn(
                'rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer text-left',
                selectedQuestion === q.id
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-800 font-semibold'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
              )}
            >
              {q.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 text-xs sm:text-sm text-slate-800 space-y-3">
          {selectedQuestion === 'overview_all' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                Tổng hợp tách riêng 1 bảng dự án ({snapshot.totalProjectsCount} dự án) và 4 bảng công việc ({snapshot.totalTaskRecordsAcross4Tables} bản ghi task, tổng {snapshot.totalRecordsAll5Tables} bản ghi):
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {snapshot.tables.map((t) => (
                  <div key={t.tableName} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {t.tableName}{' '}
                        <span className="text-[11px] font-medium text-slate-500">
                          ({t.recordKind === 'project' ? 'Dự án' : 'Công việc'})
                        </span>
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold tabular-nums">
                        {t.loadedCount} {t.recordKind === 'project' ? 'dự án' : 'bản ghi'}
                      </span>
                    </div>
                    {t.error ? (
                      <p className="text-xs text-rose-600">Lỗi: {t.error}</p>
                    ) : (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Hoàn thành: <strong>{t.completedCount}</strong> · Đang thực hiện:{' '}
                        <strong>{t.inProgressCount}</strong> · Chưa bắt đầu: <strong>{t.notStartedCount}</strong> ·
                        Chờ/Hoãn/Đình trệ: <strong>{t.waitingOrStalledCount}</strong> · Trống:{' '}
                        <strong>{t.emptyStatusCount}</strong> · Quá hạn:{' '}
                        <strong className="text-rose-600">{t.overdueCount}</strong>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedQuestion === 'upcoming_deadlines' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                Công việc sắp đến hạn (trước 1 ngày: {snapshot.tomorrowYmd}, trong ngày: {snapshot.todayYmd}) & quá hạn:
              </p>
              {snapshot.upcomingDeadlineRecords.length === 0 ? (
                <p className="text-xs text-slate-600">
                  Không có công việc nào đang mở bị quá hạn hoặc đến hạn trong hôm nay/ngày mai.
                </p>
              ) : (
                <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                  {snapshot.upcomingDeadlineRecords.map((r) => (
                    <div
                      key={`q-up-${r.sourceTable}-${r.id}`}
                      className={cn(
                        'rounded-lg border px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2',
                        r.isOverdue
                          ? 'border-rose-200 bg-rose-50/70 text-rose-900'
                          : r.isDueToday
                            ? 'border-orange-200 bg-orange-50/70 text-orange-900'
                            : 'border-amber-200 bg-amber-50/70 text-amber-900',
                      )}
                    >
                      <div className="min-w-0">
                        <span className="font-semibold">{r.title}</span>{' '}
                        <span className="text-[11px] opacity-80">({r.sourceTable})</span>
                        <div className="text-[11px] opacity-90">
                          Phụ trách: {r.assignee} · Trạng thái: {r.rawStatus} · Ưu tiên: {r.priority}
                        </div>
                      </div>
                      <span className="font-bold tabular-nums shrink-0">
                        {r.isOverdue
                          ? `Quá hạn (${r.deadline})`
                          : r.isDueToday
                            ? `Hạn hôm nay (${r.deadline})`
                            : `Trước hạn 1 ngày (${r.deadline})`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {selectedQuestion === 'member_progress' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                Tiến độ công việc theo từng thành viên (tổng hợp trên 4 bảng công việc):
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {snapshot.memberProgress.map((m) => (
                  <div key={`q-mem-${m.member}`} className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900">{m.member}</span>
                      <span className="font-bold text-indigo-700 tabular-nums">
                        {m.completionPercent}% ({m.completedCount}/{m.totalTasks} xong)
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Đang làm: {m.inProgressCount} · Chưa bắt đầu: {m.notStartedCount} · Chờ/Hoãn:{' '}
                      {m.waitingOrStalledCount} · Quá hạn:{' '}
                      <strong className="text-rose-600">{m.overdueCount}</strong> · Sắp đến hạn:{' '}
                      <strong className="text-amber-700">{m.dueTodayCount + m.dueTomorrowCount}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedQuestion === 'top_member' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                Thành viên có nhiều task nhất (xét riêng từng bảng công việc, không cộng gộp khác bảng):
              </p>
              <div className="space-y-2">
                {snapshot.tables
                  .filter((t) => t.recordKind === 'task')
                  .map((t) => {
                    const assignedBuckets = t.byAssignee.filter((b) => b.label !== '(Chưa phân công)');
                    const top = assignedBuckets[0];
                    return (
                      <div key={t.tableName} className="rounded-lg border border-slate-200 bg-white p-3">
                        <div className="font-semibold text-slate-900">{t.tableName}</div>
                        {t.error ? (
                          <p className="text-xs text-rose-600 mt-1">Lỗi: {t.error}</p>
                        ) : assignedBuckets.length === 0 ? (
                          <p className="text-xs text-slate-600 mt-1">
                            Chưa có bản ghi nào được gán người thực hiện (Chưa phân công: {t.unassignedCount}/{t.loadedCount}).
                          </p>
                        ) : (
                          <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                            Nhiều nhất:{' '}
                            <strong>
                              {assignedBuckets
                                .filter((b) => b.count === top.count)
                                .map((b) => `${b.label} (${b.count})`)
                                .join(', ')}
                            </strong>
                            {' · '}Phân bổ đầy đủ:{' '}
                            {t.byAssignee.map((b) => `${b.label}: ${b.count}`).join(' | ')}
                          </p>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {selectedQuestion === 'overdue_tasks' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                Thống kê quá hạn theo từng nguồn (Deadline/due_date &lt; {snapshot.todayYmd} và chưa hoàn thành):
              </p>
              {snapshot.tables.map((t) => {
                const overdueList = t.records.filter((r) => r.isOverdue);
                return (
                  <div key={t.tableName} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">
                        {t.tableName} ({t.recordKind === 'project' ? 'Dự án' : 'Công việc'})
                      </span>
                      {t.error ? (
                        <span className="text-xs text-rose-600 font-semibold">Lỗi: {t.error}</span>
                      ) : (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-xs font-bold tabular-nums',
                            overdueList.length > 0 ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700',
                          )}
                        >
                          {overdueList.length} quá hạn (chưa có deadline: {t.noDeadlineCount}/{t.loadedCount})
                        </span>
                      )}
                    </div>
                    {!t.error &&
                      overdueList.map((r) => (
                        <div key={r.id} className="text-xs text-rose-700 bg-rose-50/70 rounded px-2.5 py-1.5 break-words">
                          <strong>{r.title}</strong> · Phụ trách: {r.assignee} · Hạn: {r.deadline} · Trạng thái: {r.rawStatus} · ID:{' '}
                          <code className="font-mono">{r.id}</code>
                        </div>
                      ))}
                  </div>
                );
              })}
            </div>
          )}

          {selectedQuestion === 'stalled_or_unassigned' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                Công việc đang đình trệ / tạm hoãn / chờ phản hồi hoặc chưa được phân công (4 bảng task):
              </p>
              {snapshot.tables
                .filter((t) => t.recordKind === 'task')
                .map((t) => {
                  const items = t.records.filter(
                    (r) => r.category === 'waiting_or_stalled' || r.isUnassigned,
                  );
                  return (
                    <div key={t.tableName} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900">{t.tableName}</span>
                        {t.error ? (
                          <span className="text-xs text-rose-600 font-semibold">Lỗi: {t.error}</span>
                        ) : (
                          <span className="text-xs text-slate-600">
                            Chờ/Hoãn/Đình trệ: <strong>{t.waitingOrStalledCount}</strong> · Chưa phân công:{' '}
                            <strong>{t.unassignedCount}</strong>
                          </span>
                        )}
                      </div>
                      {!t.error && items.length === 0 ? (
                        <p className="text-xs text-slate-600">Không có bản ghi đình trệ hay chưa phân công.</p>
                      ) : !t.error ? (
                        <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                          {items.map((r) => (
                            <div
                              key={r.id}
                              className="text-xs text-slate-700 border-l-2 border-amber-400 pl-2 py-0.5 break-words"
                            >
                              <strong>{r.title}</strong> · Trạng thái: {r.rawStatus} · Phụ trách: {r.assignee} · ID:{' '}
                              <code className="font-mono text-[11px]">{r.id}</code>
                              {r.note && (
                                <div className="text-[11px] text-slate-600 mt-0.5">Ghi chú: {r.note}</div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
            </div>
          )}

          {selectedQuestion === 'project_progress' && (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                Tiến độ dự án (bảng{' '}
                <code className="font-mono text-xs bg-slate-200/70 px-1 py-0.5 rounded">QLCV - Dự án</code>{' '}
                đối chiếu nhiệm vụ con trong{' '}
                <code className="font-mono text-xs bg-slate-200/70 px-1 py-0.5 rounded">QLCV - Nhiệm vụ</code>):
              </p>
              {snapshot.projects.length === 0 ? (
                <p className="text-xs text-slate-600">Không có bản ghi dự án nào trong bảng QLCV - Dự án.</p>
              ) : (
                snapshot.projects.map((p) => (
                  <div key={p.projectId} className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900">
                          {p.projectName} {p.projectCode ? `(#${p.projectCode})` : ''}
                        </div>
                        <div className="text-xs text-slate-600">
                          Phụ trách: {p.owner} · Ưu tiên: {p.priority} · Trạng thái: {p.status} · Bắt đầu:{' '}
                          {p.startDate ?? '—'} · Hạn: {p.deadline ?? '—'}
                        </div>
                      </div>
                      <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-1 text-xs font-bold text-indigo-700 tabular-nums shrink-0">
                        Tiến độ ghi nhận:{' '}
                        {p.recordedProgressPercent !== null ? `${p.recordedProgressPercent}%` : 'Chưa ghi'}
                      </span>
                    </div>
                    <div className="text-xs text-slate-700 leading-relaxed">
                      Tổng nhiệm vụ liên kết: <strong>{p.linkedTaskCount}</strong> (Hoàn thành:{' '}
                      <strong>{p.completedTaskCount}</strong> · Đang thực hiện: <strong>{p.inProgressTaskCount}</strong>{' '}
                      · Chờ xử lý: <strong>{p.pendingTaskCount}</strong> · Đình trệ:{' '}
                      <strong className="text-amber-700">{p.stalledTaskCount}</strong> · Quá hạn:{' '}
                      <strong className="text-rose-600">{p.overdueTaskCount}</strong> · Chưa phân công:{' '}
                      <strong>{p.unassignedTaskCount}</strong>)
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Báo cáo đồng bộ từ Agent & Cấu hình lịch nhắc */}
      <section className="rounded-2xl border border-indigo-200/80 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-indigo-600 shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Báo cáo tổng hợp đồng bộ từ Agent &amp; Lịch nhắc Telegram
            </h2>
          </div>
          {snapshot.latestSyncedReport ? (
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              {snapshot.latestSyncedReport.syncStatus} · Mốc {snapshot.latestSyncedReport.refDateYmd ?? snapshot.todayYmd}
            </span>
          ) : (
            <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              Chưa có bản đồng bộ ghi nhận
            </span>
          )}
        </div>

        {snapshot.latestSyncedReport ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center">
              <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-2">
                <div className="text-base font-bold text-indigo-700 tabular-nums">
                  {snapshot.latestSyncedReport.totalProjects}
                </div>
                <div className="text-[11px] text-indigo-900">Dự án</div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2">
                <div className="text-base font-bold text-slate-900 tabular-nums">
                  {snapshot.latestSyncedReport.totalTasks}
                </div>
                <div className="text-[11px] text-slate-700">Nhiệm vụ</div>
              </div>
              <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-2">
                <div className="text-base font-bold text-emerald-700 tabular-nums">
                  {snapshot.latestSyncedReport.completedCount}
                </div>
                <div className="text-[11px] text-emerald-800">Hoàn thành</div>
              </div>
              <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-2">
                <div className="text-base font-bold text-blue-700 tabular-nums">
                  {snapshot.latestSyncedReport.inProgressCount}
                </div>
                <div className="text-[11px] text-blue-800">Đang làm</div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-2">
                <div className="text-base font-bold text-slate-700 tabular-nums">
                  {snapshot.latestSyncedReport.notStartedCount}
                </div>
                <div className="text-[11px] text-slate-700">Chưa bắt đầu</div>
              </div>
              <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-2">
                <div className="text-base font-bold text-amber-800 tabular-nums">
                  {snapshot.latestSyncedReport.waitingOrStalledCount}
                </div>
                <div className="text-[11px] text-amber-900">Hoãn/Đình trệ</div>
              </div>
              <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-2">
                <div className="text-base font-bold text-rose-700 tabular-nums">
                  {snapshot.latestSyncedReport.overdueCount}
                </div>
                <div className="text-[11px] text-rose-800">Quá hạn</div>
              </div>
              <div className="rounded-xl bg-orange-50/70 border border-orange-200 p-2">
                <div className="text-base font-bold text-orange-700 tabular-nums">
                  {snapshot.latestSyncedReport.dueSoonCount}
                </div>
                <div className="text-[11px] text-orange-800">Sắp đến hạn</div>
              </div>
            </div>
            {snapshot.latestSyncedReport.summaryText && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                {snapshot.latestSyncedReport.summaryText}
              </div>
            )}
          </div>
        ) : (
          <p className="text-xs text-slate-600">
            Khi Agent chạy tác vụ đồng bộ, số liệu tổng hợp và báo cáo điều hành sẽ được lưu vào bảng{' '}
            <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">QLCV - Đồng bộ báo cáo</code>{' '}
            và hiển thị tự động tại đây.
          </p>
        )}

        {snapshot.reminderRules.length > 0 && (
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="text-xs font-semibold text-slate-800">
              Cấu hình lịch nhắc việc tự động (QLCV - Cấu hình và Nhật ký nhắc việc):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {snapshot.reminderRules.map((rule) => (
                <div key={rule.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">{rule.batchType}</span>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-bold',
                        rule.isEnabled
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-200 text-slate-700',
                      )}
                    >
                      {rule.isEnabled ? 'Đang bật' : 'Chờ xác nhận'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Giờ chạy: <strong>{rule.runTime || '—'}</strong> · Chat ID:{' '}
                    <code className="font-mono">{rule.chatId ?? 'Chưa gắn'}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Danh sách công việc sắp đến hạn (trước 1 ngày / trong ngày) & quá hạn */}
      <section className="rounded-2xl border border-orange-200/80 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-orange-600 shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Công việc sắp đến hạn (trước 1 ngày: {snapshot.tomorrowYmd}, hôm nay: {snapshot.todayYmd}) &amp; Quá hạn
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs font-bold tabular-nums">
            <span className="rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-rose-700">
              Quá hạn: {snapshot.overdueRecords.length}
            </span>
            <span className="rounded-full bg-orange-50 border border-orange-200 px-2.5 py-0.5 text-orange-700">
              Hôm nay: {snapshot.dueTodayRecords.length}
            </span>
            <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-amber-800">
              Trước 1 ngày: {snapshot.dueTomorrowRecords.length}
            </span>
          </div>
        </div>

        {snapshot.upcomingDeadlineRecords.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-xs text-slate-600">
            Hiện không có công việc đang mở nào sắp đến hạn hoặc quá hạn.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="py-2 pr-3">Mức cảnh báo</th>
                  <th className="py-2 pr-3">Tên nhiệm vụ</th>
                  <th className="py-2 pr-3">Người phụ trách</th>
                  <th className="py-2 pr-3">Deadline</th>
                  <th className="py-2 pr-3">Trạng thái</th>
                  <th className="py-2 pr-3">Ưu tiên</th>
                  <th className="py-2">Bảng nguồn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {snapshot.upcomingDeadlineRecords.map((rec) => (
                  <tr key={`up-${rec.sourceTable}-${rec.id}`} className="hover:bg-slate-50/70">
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold',
                          rec.isOverdue
                            ? 'bg-rose-100 text-rose-700'
                            : rec.isDueToday
                              ? 'bg-orange-100 text-orange-800'
                              : 'bg-amber-100 text-amber-800',
                        )}
                      >
                        {rec.isOverdue
                          ? 'Quá hạn'
                          : rec.isDueToday
                            ? 'Hạn trong ngày'
                            : 'Trước hạn 1 ngày'}
                      </span>
                    </td>
                    <td className="py-2 pr-3 font-semibold text-slate-900">{rec.title}</td>
                    <td className="py-2 pr-3 whitespace-nowrap text-slate-700">{rec.assignee}</td>
                    <td className="py-2 pr-3 whitespace-nowrap font-mono text-slate-700">
                      {rec.deadline ?? '—'}
                    </td>
                    <td className="py-2 pr-3 whitespace-nowrap text-slate-700">{rec.rawStatus}</td>
                    <td className="py-2 pr-3 whitespace-nowrap text-slate-700">{rec.priority}</td>
                    <td className="py-2 whitespace-nowrap text-slate-600">{rec.sourceTable}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Tiến độ công việc theo từng thành viên */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-indigo-600 shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Tiến độ công việc theo thành viên (Tổng hợp 4 bảng nhiệm vụ)
            </h2>
          </div>
          <span className="text-xs text-slate-600 tabular-nums">
            {snapshot.memberProgress.length} nhóm / thành viên
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {snapshot.memberProgress.map((m) => (
            <div key={`mem-prog-${m.member}`} className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900 truncate">{m.member}</span>
                <span className="rounded-full bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-xs font-bold text-indigo-700 tabular-nums">
                  {m.completionPercent}% ({m.completedCount}/{m.totalTasks})
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, m.completionPercent))}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] text-slate-700">
                <span className="rounded bg-emerald-50 text-emerald-700 px-1.5 py-0.5">
                  Xong: {m.completedCount}
                </span>
                <span className="rounded bg-blue-50 text-blue-700 px-1.5 py-0.5">
                  Đang làm: {m.inProgressCount}
                </span>
                <span className="rounded bg-slate-100 text-slate-700 px-1.5 py-0.5">
                  Chưa bắt đầu: {m.notStartedCount}
                </span>
                <span className="rounded bg-amber-50 text-amber-800 px-1.5 py-0.5">
                  Chờ/Hoãn: {m.waitingOrStalledCount}
                </span>
                {m.overdueCount > 0 && (
                  <span className="rounded bg-rose-100 text-rose-700 font-semibold px-1.5 py-0.5">
                    Quá hạn: {m.overdueCount}
                  </span>
                )}
                {m.dueTodayCount + m.dueTomorrowCount > 0 && (
                  <span className="rounded bg-orange-100 text-orange-800 font-semibold px-1.5 py-0.5">
                    Sắp đến hạn: {m.dueTodayCount + m.dueTomorrowCount}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-slate-500 truncate">
                Nguồn: {m.sourceTables.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Thống kê chi tiết từng bảng */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-indigo-600 shrink-0" />
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Thống kê chi tiết theo từng nguồn dữ liệu (Thành viên · Trạng thái · Ưu tiên · Dữ liệu thiếu)
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {visibleTables.map((tbl) => (
            <div
              key={tbl.tableName}
              className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">{tbl.tableName}</h3>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                        tbl.recordKind === 'project'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-slate-100 text-slate-700',
                      )}
                    >
                      {tbl.recordKind === 'project' ? 'Dự án' : 'Công việc'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{tbl.description}</p>
                </div>
                <div className="sm:text-right shrink-0">
                  <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 tabular-nums">
                    {tbl.loadedCount} {tbl.recordKind === 'project' ? 'dự án' : 'bản ghi'}
                  </span>
                  {tbl.countFromApi !== null && (
                    <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                      countRecords: {tbl.countFromApi}
                    </div>
                  )}
                </div>
              </div>

              {tbl.error ? (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Lỗi truy vấn bảng: {tbl.error}</span>
                </div>
              ) : tbl.loadedCount === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-600 text-center">
                  Bảng hiện chưa có bản ghi nào.
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center">
                    <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/70 p-2">
                      <div className="text-base font-bold text-emerald-700 tabular-nums">{tbl.completedCount}</div>
                      <div className="text-[11px] text-emerald-800">Hoàn thành</div>
                    </div>
                    <div className="rounded-xl bg-blue-50/80 border border-blue-200/70 p-2">
                      <div className="text-base font-bold text-blue-700 tabular-nums">{tbl.inProgressCount}</div>
                      <div className="text-[11px] text-blue-800">Đang làm</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-2">
                      <div className="text-base font-bold text-slate-700 tabular-nums">{tbl.notStartedCount}</div>
                      <div className="text-[11px] text-slate-700">Chưa bắt đầu</div>
                    </div>
                    <div className="rounded-xl bg-amber-50/80 border border-amber-200/70 p-2">
                      <div className="text-base font-bold text-amber-800 tabular-nums">
                        {tbl.waitingOrStalledCount}
                      </div>
                      <div className="text-[11px] text-amber-900">Chờ / Hoãn</div>
                    </div>
                    <div className="rounded-xl bg-rose-50/80 border border-rose-200/70 p-2">
                      <div className="text-base font-bold text-rose-700 tabular-nums">{tbl.overdueCount}</div>
                      <div className="text-[11px] text-rose-800">Quá hạn</div>
                    </div>
                    <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-2">
                      <div className="text-base font-bold text-zinc-700 tabular-nums">{tbl.unassignedCount}</div>
                      <div className="text-[11px] text-zinc-700">Chưa gán</div>
                    </div>
                  </div>

                  {/* Mức độ đầy đủ trường dữ liệu */}
                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-600 bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2">
                    <span>
                      Thiếu trạng thái: <strong className="text-slate-800">{tbl.emptyStatusCount}</strong>
                    </span>
                    <span>·</span>
                    <span>
                      Thiếu deadline: <strong className="text-slate-800">{tbl.noDeadlineCount}</strong>
                    </span>
                    <span>·</span>
                    <span>
                      Thiếu ưu tiên: <strong className="text-slate-800">{tbl.missingPriorityCount}</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Users className="h-3.5 w-3.5 text-indigo-600" />
                        <span>Theo thành viên</span>
                      </div>
                      <ul className="space-y-1 text-xs">
                        {tbl.byAssignee.map((b) => (
                          <li key={b.label} className="flex items-center justify-between gap-2 text-slate-700">
                            <span className="truncate">{b.label}</span>
                            <span className="font-semibold tabular-nums">{b.count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <ListChecks className="h-3.5 w-3.5 text-blue-600" />
                        <span>Theo trạng thái</span>
                      </div>
                      <ul className="space-y-1 text-xs">
                        {tbl.byStatus.map((b) => (
                          <li key={b.label} className="flex items-center justify-between gap-2 text-slate-700">
                            <span className="truncate">{b.label}</span>
                            <span className="font-semibold tabular-nums">{b.count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <BarChart3 className="h-3.5 w-3.5 text-amber-600" />
                        <span>Theo ưu tiên</span>
                      </div>
                      <ul className="space-y-1 text-xs">
                        {tbl.byPriority.map((b) => (
                          <li key={b.label} className="flex items-center justify-between gap-2 text-slate-700">
                            <span className="truncate">{b.label}</span>
                            <span className="font-semibold tabular-nums">{b.count}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tiến độ dự án */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <FolderKanban className="h-4 w-4 text-indigo-600 shrink-0" />
          <h2 className="text-sm sm:text-base font-bold text-slate-900">
            Tiến độ dự án (
            <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">QLCV - Dự án</code> &{' '}
            <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">QLCV - Nhiệm vụ</code>)
          </h2>
        </div>

        {snapshot.projects.length === 0 ? (
          <p className="text-xs text-slate-600">Chưa có dự án nào trong bảng QLCV - Dự án.</p>
        ) : (
          <div className="space-y-3">
            {snapshot.projects.map((p) => (
              <div key={p.projectId} className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900">
                      {p.projectName} {p.projectCode ? `(Mã #${p.projectCode})` : ''}
                    </div>
                    <div className="text-xs text-slate-600 break-words">
                      ID: <code className="font-mono">{p.projectId}</code> · Phụ trách: <strong>{p.owner}</strong> ·
                      Ưu tiên: <strong>{p.priority}</strong> · Trạng thái: <strong>{p.status}</strong>
                    </div>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <div className="text-sm font-bold text-indigo-700 tabular-nums">
                      DB: {p.recordedProgressPercent !== null ? `${p.recordedProgressPercent}%` : 'Chưa ghi'} · Thực tế: {p.calculatedProgressPercent}%
                    </div>
                    <div className="text-[11px] text-slate-600">
                      {p.startDate ?? '—'} → {p.deadline ?? '—'}
                    </div>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full transition-all"
                    style={{ width: `${Math.min(100, Math.max(0, p.recordedProgressPercent ?? p.calculatedProgressPercent))}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-slate-700">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5">Tổng nhiệm vụ: {p.linkedTaskCount}</span>
                  <span className="rounded-md bg-emerald-50 text-emerald-700 px-2 py-0.5">
                    Hoàn thành: {p.completedTaskCount}
                  </span>
                  <span className="rounded-md bg-blue-50 text-blue-700 px-2 py-0.5">
                    Đang thực hiện: {p.inProgressTaskCount}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5">Chờ xử lý: {p.pendingTaskCount}</span>
                  <span className="rounded-md bg-amber-50 text-amber-800 px-2 py-0.5">
                    Đình trệ: {p.stalledTaskCount}
                  </span>
                  <span className="rounded-md bg-rose-50 text-rose-700 px-2 py-0.5">
                    Quá hạn: {p.overdueTaskCount}
                  </span>
                  <span className="rounded-md bg-zinc-100 px-2 py-0.5">
                    Chưa phân công: {p.unassignedTaskCount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Công việc cần chú ý */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Công việc cần chú ý (Quá hạn · Đình trệ/Hoãn/Chờ · Chưa phân công · Có vướng mắc)
            </h2>
          </div>
          <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-800 tabular-nums shrink-0">
            {filteredAttentionRecords.length} bản ghi
          </span>
        </div>

        {filteredAttentionRecords.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-600">
            Không có công việc cần chú ý khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="py-2 pr-3">Nguồn bảng</th>
                  <th className="py-2 pr-3">Công việc & ID</th>
                  <th className="py-2 pr-3">Trạng thái</th>
                  <th className="py-2 pr-3">Phụ trách</th>
                  <th className="py-2 pr-3">Ưu tiên / Hạn</th>
                  <th className="py-2">Cảnh báo / Vướng mắc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAttentionRecords.map((rec) => {
                  const badge = CATEGORY_BADGES[rec.category];
                  return (
                    <tr key={`${rec.sourceTable}-${rec.id}`} className="align-top hover:bg-slate-50/80">
                      <td className="py-2.5 pr-3 whitespace-nowrap font-medium text-slate-700">
                        {rec.sourceTable}
                      </td>
                      <td className="py-2.5 pr-3 min-w-[200px]">
                        <div className="font-semibold text-slate-900">{rec.title}</div>
                        <div className="font-mono text-[11px] text-slate-500">{rec.id}</div>
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap">
                        <span
                          className={cn(
                            'inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium',
                            badge.cls,
                          )}
                        >
                          {rec.rawStatus}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap">
                        {rec.isUnassigned ? (
                          <span className="inline-flex items-center gap-1 text-zinc-700 font-medium">
                            <UserX className="h-3.5 w-3.5 text-zinc-500" />
                            Chưa phân công
                          </span>
                        ) : (
                          <span className="text-slate-800">{rec.assignee}</span>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap text-slate-700">
                        <div>{rec.priority}</div>
                        <div
                          className={cn(
                            'text-[11px]',
                            rec.isOverdue ? 'text-rose-600 font-bold' : 'text-slate-500',
                          )}
                        >
                          {rec.deadline
                            ? rec.isOverdue
                              ? `Quá hạn (${rec.deadline})`
                              : rec.deadline
                            : 'Chưa có deadline'}
                        </div>
                      </td>
                      <td className="py-2.5 min-w-[220px] text-slate-700">
                        <div className="flex flex-wrap gap-1 mb-1">
                          {rec.isOverdue && (
                            <span className="inline-flex items-center gap-1 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                              <CalendarClock className="h-3 w-3" />
                              Quá hạn
                            </span>
                          )}
                          {rec.category === 'waiting_or_stalled' && (
                            <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                              <Clock3 className="h-3 w-3" />
                              {rec.rawStatus}
                            </span>
                          )}
                          {rec.isUnassigned && (
                            <span className="inline-flex items-center gap-1 rounded bg-zinc-200 px-1.5 py-0.5 text-[10px] font-bold text-zinc-700">
                              Chưa phân công
                            </span>
                          )}
                        </div>
                        {rec.note && <p className="text-[11px] text-slate-600 line-clamp-3">{rec.note}</p>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Danh sách tra cứu toàn bộ bản ghi theo bộ lọc */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Danh sách bản ghi theo bộ lọc hiện tại
            </h2>
          </div>
          <span className="text-xs text-slate-600 tabular-nums">
            Hiển thị {filteredAllRecords.length} bản ghi
          </span>
        </div>

        {filteredAllRecords.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-600">
            Không tìm thấy bản ghi nào khớp từ khóa.
          </div>
        ) : (
          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-white">
                <tr className="border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="py-2 pr-3">Bảng</th>
                  <th className="py-2 pr-3">Tiêu đề</th>
                  <th className="py-2 pr-3">Trạng thái</th>
                  <th className="py-2 pr-3">Phụ trách</th>
                  <th className="py-2 pr-3">Ưu tiên</th>
                  <th className="py-2">Hạn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAllRecords.map((rec) => (
                  <tr key={`all-${rec.sourceTable}-${rec.id}`} className="hover:bg-slate-50/70">
                    <td className="py-2 pr-3 whitespace-nowrap text-slate-700">{rec.sourceTable}</td>
                    <td className="py-2 pr-3 font-medium text-slate-900">
                      {rec.title}
                      <span className="block font-mono text-[10px] text-slate-500">{rec.id}</span>
                    </td>
                    <td className="py-2 pr-3 whitespace-nowrap">{rec.rawStatus}</td>
                    <td className="py-2 pr-3 whitespace-nowrap">{rec.assignee}</td>
                    <td className="py-2 pr-3 whitespace-nowrap">{rec.priority}</td>
                    <td
                      className={cn(
                        'py-2 whitespace-nowrap',
                        rec.isOverdue ? 'text-rose-600 font-semibold' : 'text-slate-600',
                      )}
                    >
                      {rec.deadline ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
