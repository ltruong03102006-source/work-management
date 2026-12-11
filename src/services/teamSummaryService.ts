import { countRecordsAsync, listRecordsAsync } from '@/runtime/apis';

export type QlcvSourceTable =
  | 'kanban_tasks'
  | 'QLCV - Dự án'
  | 'QLCV - Nhiệm vụ'
  | 'Quản lý công việc'
  | 'Danh sách công việc';

export const QLCV_SOURCE_TABLES: QlcvSourceTable[] = [
  'kanban_tasks',
];

export const QLCV_TASK_TABLES: QlcvSourceTable[] = [
  'kanban_tasks',
];

export const SOURCE_DESCRIPTIONS: Record<QlcvSourceTable, string> = {
  kanban_tasks: 'Bảng Kanban chính của MiniApp Quản lý công việc',
  'QLCV - Dự án': 'Danh mục dự án trong hệ QLCV (liên kết 1-N với QLCV - Nhiệm vụ theo Tên dự án)',
  'QLCV - Nhiệm vụ': 'Nhiệm vụ theo dự án trong hệ QLCV',
  'Quản lý công việc': 'Bảng theo dõi đầu việc triển khai & vướng mắc',
  'Danh sách công việc': 'Bảng danh sách công việc đầu mối độc lập',
};

export type NormalizedCategory =
  | 'completed'
  | 'in_progress'
  | 'not_started'
  | 'waiting_or_stalled'
  | 'empty';

export const QLCV_SYNC_REPORT_TABLE = 'QLCV - Đồng bộ báo cáo';
export const QLCV_REMINDER_CONFIG_TABLE = 'QLCV - Cấu hình và Nhật ký nhắc việc';

export interface NormalizedRecord {
  id: string;
  sourceTable: QlcvSourceTable;
  recordKind: 'project' | 'task';
  title: string;
  rawStatus: string;
  category: NormalizedCategory;
  priority: string;
  assignee: string;
  isUnassigned: boolean;
  deadline: string | null;
  isOverdue: boolean;
  isDueToday: boolean;
  isDueTomorrow: boolean;
  progressPercent: number | null;
  projectName: string | null;
  note: string | null;
  timeUrgency: string | null;
}

export interface CountBucket {
  label: string;
  count: number;
}

export interface TableSummary {
  tableName: QlcvSourceTable;
  recordKind: 'project' | 'task';
  description: string;
  countFromApi: number | null;
  loadedCount: number;
  error: string | null;
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  waitingOrStalledCount: number;
  emptyStatusCount: number;
  missingPriorityCount: number;
  overdueCount: number;
  dueTodayCount: number;
  dueTomorrowCount: number;
  noDeadlineCount: number;
  unassignedCount: number;
  byStatus: CountBucket[];
  byPriority: CountBucket[];
  byAssignee: CountBucket[];
  records: NormalizedRecord[];
}

export interface ProjectProgressSummary {
  projectId: string;
  projectName: string;
  projectCode: string | null;
  status: string;
  priority: string;
  owner: string;
  startDate: string | null;
  deadline: string | null;
  isOverdue: boolean;
  recordedProgressPercent: number | null;
  calculatedProgressPercent: number;
  linkedTaskCount: number;
  completedTaskCount: number;
  inProgressTaskCount: number;
  stalledTaskCount: number;
  pendingTaskCount: number;
  overdueTaskCount: number;
  unassignedTaskCount: number;
  linkedTasks: NormalizedRecord[];
}

export interface MemberProgressSummary {
  member: string;
  totalTasks: number;
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  waitingOrStalledCount: number;
  overdueCount: number;
  dueTodayCount: number;
  dueTomorrowCount: number;
  completionPercent: number;
  sourceTables: QlcvSourceTable[];
}

export interface SyncedAgentReportSummary {
  recordId: string;
  title: string;
  refDateYmd: string | null;
  syncedAtIso: string | null;
  syncStatus: string;
  totalProjects: number;
  totalTasks: number;
  completedCount: number;
  inProgressCount: number;
  notStartedCount: number;
  waitingOrStalledCount: number;
  overdueCount: number;
  dueSoonCount: number;
  summaryText: string;
  memberProgress: Array<Record<string, any>>;
  projectProgress: Array<Record<string, any>>;
  deadlineAlerts: Array<Record<string, any>>;
}

export interface ReminderScheduleRule {
  id: string;
  key: string;
  batchType: string;
  title: string;
  runTime: string;
  daysBefore: number | null;
  chatId: string | null;
  isEnabled: boolean;
  sendStatus: string;
}

export interface DuplicateAuditSummary {
  duplicateIdCount: number;
  duplicateTitleCount: number;
  duplicateIdExamples: string[];
  duplicateTitleExamples: string[];
}

export interface TeamSummarySnapshot {
  fetchedAtIso: string;
  todayYmd: string;
  tomorrowYmd: string;
  totalRecordsAll5Tables: number;
  totalProjectsCount: number;
  totalTaskRecordsAcross4Tables: number;
  tables: TableSummary[];
  projects: ProjectProgressSummary[];
  memberProgress: MemberProgressSummary[];
  overdueRecords: NormalizedRecord[];
  dueTodayRecords: NormalizedRecord[];
  dueTomorrowRecords: NormalizedRecord[];
  upcomingDeadlineRecords: NormalizedRecord[];
  attentionRecords: NormalizedRecord[];
  latestSyncedReport: SyncedAgentReportSummary | null;
  reminderRules: ReminderScheduleRule[];
  duplicateAudit: DuplicateAuditSummary;
  hasAnyError: boolean;
  fromCache?: boolean;
}

const CACHE_TTL_MS = 30_000;
let cachedSnapshot: { data: TeamSummarySnapshot; timestampMs: number } | null = null;
let inFlightPromise: Promise<TeamSummarySnapshot> | null = null;

function getLocalYmdWithOffset(offsetDays = 0): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTodayLocalYmd(): string {
  return getLocalYmdWithOffset(0);
}

function normalizeStatusCategory(status: string | null | undefined): NormalizedCategory {
  if (!status || !String(status).trim()) return 'empty';
  const s = String(status).trim();
  if (s === 'Hoàn thành' || s === 'Đã hoàn thành' || s === 'done') return 'completed';
  if (s === 'Đang làm' || s === 'Đang thực hiện' || s === 'Đang triển khai' || s === 'in_progress') {
    return 'in_progress';
  }
  if (
    s === 'Cần làm' ||
    s === 'Chưa bắt đầu' ||
    s === 'Chờ xử lý' ||
    s === 'Lập kế hoạch' ||
    s === 'todo'
  ) {
    return 'not_started';
  }
  return 'waiting_or_stalled';
}

function extractUserText(raw: any, userNameMap?: Map<string, string>): string {
  if (!raw) return '';
  if (Array.isArray(raw)) {
    return raw
      .map((item) => extractUserText(item, userNameMap))
      .filter(Boolean)
      .join(', ');
  }
  if (typeof raw === 'object') {
    const idKey = raw.id !== undefined && raw.id !== null ? String(raw.id) : '';
    const candidate = raw.name ?? raw.fullName ?? (idKey ? userNameMap?.get(idKey) : '') ?? '';
    return String(candidate).trim();
  }
  const s = String(raw).trim();
  if (!s) return '';
  return userNameMap?.get(s) ?? s;
}

function hasUnresolvedKanbanAssignee(rows: Array<Record<string, any>>): boolean {
  for (const r of rows) {
    const raw = r?.assignee_id;
    if (!raw) continue;
    if (Array.isArray(raw)) {
      for (const item of raw) {
        if (typeof item === 'string' && item.trim()) return true;
        if (item && typeof item === 'object' && !item.name && item.id) return true;
      }
    } else if (typeof raw === 'string' && raw.trim()) {
      return true;
    } else if (typeof raw === 'object' && !raw.name && raw.id) {
      return true;
    }
  }
  return false;
}

function extractAssignee(
  row: Record<string, any>,
  tableName: QlcvSourceTable,
  userNameMap: Map<string, string>,
): { assignee: string; isUnassigned: boolean } {
  let raw: any = null;
  if (tableName === 'kanban_tasks') raw = row.assignee_id;
  else if (tableName === 'QLCV - Nhiệm vụ') raw = row['Người thực hiện'];
  else raw = row['Người phụ trách'];

  const text = extractUserText(raw, tableName === 'kanban_tasks' ? userNameMap : undefined);
  return text
    ? { assignee: text, isUnassigned: false }
    : { assignee: '(Chưa phân công)', isUnassigned: true };
}

function extractTitle(row: Record<string, any>, tableName: QlcvSourceTable): string {
  if (tableName === 'kanban_tasks') return String(row.title ?? '').trim() || '(Chưa có tiêu đề)';
  if (tableName === 'QLCV - Dự án') return String(row['Tên dự án'] ?? '').trim() || '(Chưa có tên dự án)';
  if (tableName === 'QLCV - Nhiệm vụ') return String(row['Tên nhiệm vụ'] ?? '').trim() || '(Chưa có tên nhiệm vụ)';
  return String(row['Tên công việc'] ?? '').trim() || '(Chưa có tên công việc)';
}

function extractPriority(row: Record<string, any>, tableName: QlcvSourceTable): string {
  if (tableName === 'kanban_tasks') return String(row.priority ?? '').trim() || '(Trống)';
  if (tableName === 'QLCV - Dự án' || tableName === 'QLCV - Nhiệm vụ') {
    return String(row['Mức ưu tiên'] ?? '').trim() || '(Trống)';
  }
  return String(row['Mức độ quan trọng'] ?? '').trim() || '(Trống)';
}

function parseIsoYmd(raw: any): string | null {
  if (!raw) return null;
  const s = String(raw).trim();
  const match = s.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

function extractDeadline(row: Record<string, any>, tableName: QlcvSourceTable): string | null {
  const raw = tableName === 'kanban_tasks' ? row.due_date : row.Deadline;
  return parseIsoYmd(raw);
}

function extractNote(row: Record<string, any>, tableName: QlcvSourceTable): string | null {
  let raw: any = null;
  if (tableName === 'kanban_tasks') raw = row.waiting_note ?? row.description;
  else if (tableName === 'QLCV - Nhiệm vụ') raw = row['Rui-ro-ghi-chu'];
  else if (tableName === 'QLCV - Dự án') raw = row['Ghi chú'] ?? row['Mô tả'];
  else raw = row['Khó khăn/Vướng mắc'];
  if (!raw) return null;
  const s = String(raw).trim();
  return s || null;
}

function toBuckets(map: Map<string, number>): CountBucket[] {
  return Array.from(map.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'vi'));
}

function unwrapApiResult(res: any): Record<string, any> {
  if (!res || typeof res !== 'object') return {};
  if (res.result && typeof res.result === 'object') return res.result;
  if (res.data?.result && typeof res.data.result === 'object') return res.data.result;
  if (res.data && typeof res.data === 'object') return res.data;
  return res;
}

function assertApiOk(res: any, tableName: string): void {
  if (!res || typeof res !== 'object') return;
  const status = res.statusCode ?? res.data?.code ?? res.code;
  if (typeof status === 'number' && status >= 400) {
    const msg = res.data?.message ?? res.message ?? `HTTP ${status}`;
    throw new Error(`Bảng "${tableName}": ${msg}`);
  }
  if (res.error) {
    throw new Error(`Bảng "${tableName}": ${String(res.error)}`);
  }
}

async function fetchAllRowsReadOnly(tableName: string): Promise<Array<Record<string, any>>> {
  const pageSize = 100;
  let offset = 0;
  const allRows: Array<Record<string, any>> = [];

  for (let guard = 0; guard < 10; guard += 1) {
    const res: any = await listRecordsAsync({
      path_param: { tableName },
      body: { limit: pageSize, offset, includeTotal: true },
    });
    assertApiOk(res, tableName);
    const payload = unwrapApiResult(res);
    const rawList = Array.isArray(payload.list)
      ? payload.list
      : Array.isArray(payload.items)
        ? payload.items
        : Array.isArray(res?.data)
          ? res.data
          : [];
    allRows.push(...rawList);
    const total = payload.total ?? payload.pageInfo?.totalRows;
    const hasNext = Boolean(payload.hasMore ?? payload.pageInfo?.hasNextPage);
    if (
      rawList.length < pageSize ||
      (typeof total === 'number' && allRows.length >= total) ||
      (!hasNext && rawList.length === 0)
    ) {
      break;
    }
    if (!hasNext && typeof total !== 'number') {
      break;
    }
    offset += rawList.length;
  }

  return allRows;
}

function parseJsonArraySafe(raw: any): Array<Record<string, any>> {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

async function fetchLatestSyncedReportSafe(): Promise<SyncedAgentReportSummary | null> {
  try {
    const res: any = await listRecordsAsync({
      path_param: { tableName: QLCV_SYNC_REPORT_TABLE },
      body: {
        limit: 5,
        offset: 0,
        sorts: [{ fieldName: 'Ngày cập nhật', direction: 'desc' }],
      },
    });
    assertApiOk(res, QLCV_SYNC_REPORT_TABLE);
    const payload = unwrapApiResult(res);
    const list: Array<Record<string, any>> = Array.isArray(payload.list)
      ? payload.list
      : Array.isArray(payload.items)
        ? payload.items
        : [];
    if (list.length === 0) return null;
    const row = list[0];
    return {
      recordId: String(row.id ?? ''),
      title: String(row['Tieu-de-bao-cao'] ?? 'Báo cáo đồng bộ QLCV'),
      refDateYmd: parseIsoYmd(row['Ngay-moc']),
      syncedAtIso: row['Thoi-diem-dong-bo'] ? String(row['Thoi-diem-dong-bo']) : row['Ngày cập nhật'] ?? null,
      syncStatus: String(row['Trang-thai-dong-bo'] ?? 'Đã đồng bộ'),
      totalProjects: Number(row['Tong-du-an'] ?? 0),
      totalTasks: Number(row['Tong-nhiem-vu'] ?? 0),
      completedCount: Number(row['Hoan-thanh'] ?? 0),
      inProgressCount: Number(row['Dang-thuc-hien'] ?? 0),
      notStartedCount: Number(row['Chua-bat-dau'] ?? 0),
      waitingOrStalledCount: Number(row['Tam-hoan-dinh-tre'] ?? 0),
      overdueCount: Number(row['Qua-han'] ?? 0),
      dueSoonCount: Number(row['Sap-den-han'] ?? 0),
      summaryText: String(row['Bao-cao-tong-hop'] ?? ''),
      memberProgress: parseJsonArraySafe(row['Tien-do-thanh-vien']),
      projectProgress: parseJsonArraySafe(row['Tien-do-du-an']),
      deadlineAlerts: parseJsonArraySafe(row['Danh-sach-canh-bao-han']),
    };
  } catch {
    return null;
  }
}

async function fetchReminderRulesSafe(): Promise<ReminderScheduleRule[]> {
  try {
    const res: any = await listRecordsAsync({
      path_param: { tableName: QLCV_REMINDER_CONFIG_TABLE },
      body: {
        limit: 20,
        offset: 0,
        filters: [{ fieldName: 'Loai-ban-ghi', operator: 'eq', value: 'Cấu hình lịch' }],
      },
    });
    assertApiOk(res, QLCV_REMINDER_CONFIG_TABLE);
    const payload = unwrapApiResult(res);
    const list: Array<Record<string, any>> = Array.isArray(payload.list)
      ? payload.list
      : Array.isArray(payload.items)
        ? payload.items
        : [];
    return list.map((row) => ({
      id: String(row.id ?? ''),
      key: String(row['Khoa-chong-trung'] ?? ''),
      batchType: String(row['Dot-nhac'] ?? ''),
      title: String(row['Ten-nhiem-vu'] ?? ''),
      runTime: String(row['Gio-chay-cau-hinh'] ?? ''),
      daysBefore:
        row['So-ngay-nhac-truoc'] !== null && row['So-ngay-nhac-truoc'] !== undefined
          ? Number(row['So-ngay-nhac-truoc'])
          : null,
      chatId: row['Chat-ID-dich'] ? String(row['Chat-ID-dich']) : null,
      isEnabled: Boolean(row['Kich-hoat']),
      sendStatus: String(row['Trang-thai-gui'] ?? 'Chờ xác nhận'),
    }));
  } catch {
    return [];
  }
}

async function runFreshSnapshotFetch(): Promise<TeamSummarySnapshot> {
  const todayYmd = getTodayLocalYmd();
  const tomorrowYmd = getLocalYmdWithOffset(1);
  const userNameMap = new Map<string, string>();

  // Chỉ truy vấn các bảng thuộc danh mục Quản lý công việc (kanban_tasks, teams, users)
  const [rawResults, rawTeamRows, rawUserRows] = await Promise.all([
    Promise.all(
      QLCV_SOURCE_TABLES.map(async (tableName) => {
        try {
          const [countRes, rows] = await Promise.all([
            countRecordsAsync({ path_param: { tableName } }).catch(() => null),
            fetchAllRowsReadOnly(tableName),
          ]);
          const countPayload = unwrapApiResult(countRes);
          const countFromApi =
            typeof countPayload?.count === 'number' ? countPayload.count : null;
          return { tableName, rows, countFromApi, error: null as string | null };
        } catch (err: any) {
          return {
            tableName,
            rows: [] as Array<Record<string, any>>,
            countFromApi: null,
            error: err?.message ? String(err.message) : 'Không thể truy vấn bảng từ RedAI Database',
          };
        }
      }),
    ),
    fetchAllRowsReadOnly('teams').catch(() => [] as Array<Record<string, any>>),
    fetchAllRowsReadOnly('users').catch(() => [] as Array<Record<string, any>>),
  ]);

  const latestSyncedReport: TeamSummarySnapshot['latestSyncedReport'] = null;
  const reminderRules: TeamSummarySnapshot['reminderRules'] = [];

  for (const u of rawUserRows) {
    if (u?.id && u?.name) {
      userNameMap.set(String(u.id), String(u.name).trim());
    }
  }

  let rawProjectRows: Array<Record<string, any>> = [];
  const tableSummaries: TableSummary[] = rawResults.map(({ tableName, rows, countFromApi, error }) => {
    const recordKind: 'project' | 'task' = tableName === 'QLCV - Dự án' ? 'project' : 'task';
    if (error) {
      return {
        tableName,
        recordKind,
        description: SOURCE_DESCRIPTIONS[tableName],
        countFromApi: null,
        loadedCount: 0,
        error,
        completedCount: 0,
        inProgressCount: 0,
        notStartedCount: 0,
        waitingOrStalledCount: 0,
        emptyStatusCount: 0,
        missingPriorityCount: 0,
        overdueCount: 0,
        dueTodayCount: 0,
        dueTomorrowCount: 0,
        noDeadlineCount: 0,
        unassignedCount: 0,
        byStatus: [],
        byPriority: [],
        byAssignee: [],
        records: [],
      };
    }

    if (tableName === 'QLCV - Dự án') {
      rawProjectRows = rows;
    }

    const statusMap = new Map<string, number>();
    const priorityMap = new Map<string, number>();
    const assigneeMap = new Map<string, number>();

    let completedCount = 0;
    let inProgressCount = 0;
    let notStartedCount = 0;
    let waitingOrStalledCount = 0;
    let emptyStatusCount = 0;
    let missingPriorityCount = 0;
    let overdueCount = 0;
    let dueTodayCount = 0;
    let dueTomorrowCount = 0;
    let noDeadlineCount = 0;
    let unassignedCount = 0;

    const normalized: NormalizedRecord[] = rows.map((row) => {
      const rawStatusVal = tableName === 'kanban_tasks' ? row.status : row['Trạng thái'];
      const rawStatus = rawStatusVal && String(rawStatusVal).trim() ? String(rawStatusVal).trim() : '(Trống)';
      const category = normalizeStatusCategory(rawStatusVal);

      if (category === 'completed') completedCount += 1;
      else if (category === 'in_progress') inProgressCount += 1;
      else if (category === 'not_started') notStartedCount += 1;
      else if (category === 'waiting_or_stalled') waitingOrStalledCount += 1;
      else emptyStatusCount += 1;

      const priority = extractPriority(row, tableName);
      if (priority === '(Trống)') missingPriorityCount += 1;

      const { assignee, isUnassigned } = extractAssignee(row, tableName, userNameMap);
      if (isUnassigned) unassignedCount += 1;

      const deadline = extractDeadline(row, tableName);
      if (!deadline) noDeadlineCount += 1;
      const isOpen = category !== 'completed';
      const isOverdue = Boolean(deadline && deadline < todayYmd && isOpen);
      const isDueToday = Boolean(deadline && deadline === todayYmd && isOpen);
      const isDueTomorrow = Boolean(deadline && deadline === tomorrowYmd && isOpen);
      if (isOverdue) overdueCount += 1;
      if (isDueToday) dueTodayCount += 1;
      if (isDueTomorrow) dueTomorrowCount += 1;

      statusMap.set(rawStatus, (statusMap.get(rawStatus) ?? 0) + 1);
      priorityMap.set(priority, (priorityMap.get(priority) ?? 0) + 1);
      assigneeMap.set(assignee, (assigneeMap.get(assignee) ?? 0) + 1);

      const rawProgress = row['Tien-do-percent'];
      const progressNum =
        rawProgress !== null && rawProgress !== undefined && rawProgress !== ''
          ? Number(rawProgress)
          : null;

      return {
        id: String(row.id ?? ''),
        sourceTable: tableName,
        recordKind,
        title: extractTitle(row, tableName),
        rawStatus,
        category,
        priority,
        assignee,
        isUnassigned,
        deadline,
        isOverdue,
        isDueToday,
        isDueTomorrow,
        progressPercent: Number.isFinite(progressNum) ? progressNum : null,
        projectName:
          tableName === 'QLCV - Nhiệm vụ' && row['Dự án'] ? String(row['Dự án']).trim() : null,
        note: extractNote(row, tableName),
        timeUrgency: row['Mức độ thời gian'] ? String(row['Mức độ thời gian']).trim() : null,
      };
    });

    return {
      tableName,
      recordKind,
      description: SOURCE_DESCRIPTIONS[tableName],
      countFromApi,
      loadedCount: normalized.length,
      error: null,
      completedCount,
      inProgressCount,
      notStartedCount,
      waitingOrStalledCount,
      emptyStatusCount,
      missingPriorityCount,
      overdueCount,
      dueTodayCount,
      dueTomorrowCount,
      noDeadlineCount,
      unassignedCount,
      byStatus: toBuckets(statusMap),
      byPriority: toBuckets(priorityMap),
      byAssignee: toBuckets(assigneeMap),
      records: normalized,
    };
  });

  const kanbanRawRows = rawResults.find((r) => r.tableName === 'kanban_tasks')?.rows ?? [];
  const kanbanSummary = tableSummaries.find((t) => t.tableName === 'kanban_tasks');
  const kanbanRecords = kanbanSummary?.records ?? [];
  const kanbanTeamById = new Map<string, string>();
  for (const row of kanbanRawRows) {
    if (row?.id) {
      kanbanTeamById.set(String(row.id), row.team_id ? String(row.team_id) : '');
    }
  }

  const projects: ProjectProgressSummary[] = rawTeamRows.map((team) => {
    const teamId = String(team.id ?? '');
    const teamName = String(team.name ?? '').trim() || 'Team Sản phẩm';
    const linkedTasks = kanbanRecords.filter((rec) => {
      const recTeamId = kanbanTeamById.get(rec.id) ?? '';
      return recTeamId ? recTeamId === teamId : rawTeamRows.length === 1;
    });
    const completedTaskCount = linkedTasks.filter((t) => t.category === 'completed').length;
    const calculatedProgressPercent =
      linkedTasks.length > 0 ? Math.round((completedTaskCount / linkedTasks.length) * 100) : 0;

    return {
      projectId: teamId,
      projectName: teamName,
      projectCode: null,
      status: 'Đang hoạt động',
      priority: 'Bình thường',
      owner: '(Nhóm làm việc)',
      startDate: null,
      deadline: null,
      isOverdue: false,
      recordedProgressPercent: null,
      calculatedProgressPercent,
      linkedTaskCount: linkedTasks.length,
      completedTaskCount,
      inProgressTaskCount: linkedTasks.filter((t) => t.category === 'in_progress').length,
      stalledTaskCount: linkedTasks.filter((t) => t.category === 'waiting_or_stalled').length,
      pendingTaskCount: linkedTasks.filter((t) => t.category === 'not_started').length,
      overdueTaskCount: linkedTasks.filter((t) => t.isOverdue).length,
      unassignedTaskCount: linkedTasks.filter((t) => t.isUnassigned).length,
      linkedTasks,
    };
  });

  // Thống kê tiến độ theo từng thành viên trên 4 bảng công việc
  const memberAcc = new Map<
    string,
    MemberProgressSummary & { tableSet: Set<QlcvSourceTable> }
  >();
  for (const tbl of tableSummaries) {
    if (tbl.recordKind !== 'task') continue;
    for (const r of tbl.records) {
      const names = r.isUnassigned
        ? ['(Chưa phân công)']
        : r.assignee
            .split(',')
            .map((x) => x.trim())
            .filter(Boolean);
      for (const member of names) {
        if (!memberAcc.has(member)) {
          memberAcc.set(member, {
            member,
            totalTasks: 0,
            completedCount: 0,
            inProgressCount: 0,
            notStartedCount: 0,
            waitingOrStalledCount: 0,
            overdueCount: 0,
            dueTodayCount: 0,
            dueTomorrowCount: 0,
            completionPercent: 0,
            sourceTables: [],
            tableSet: new Set<QlcvSourceTable>(),
          });
        }
        const entry = memberAcc.get(member)!;
        entry.totalTasks += 1;
        entry.tableSet.add(tbl.tableName);
        if (r.category === 'completed') entry.completedCount += 1;
        else if (r.category === 'in_progress') entry.inProgressCount += 1;
        else if (r.category === 'not_started') entry.notStartedCount += 1;
        else if (r.category === 'waiting_or_stalled') entry.waitingOrStalledCount += 1;
        if (r.isOverdue) entry.overdueCount += 1;
        if (r.isDueToday) entry.dueTodayCount += 1;
        if (r.isDueTomorrow) entry.dueTomorrowCount += 1;
      }
    }
  }
  const memberProgress: MemberProgressSummary[] = Array.from(memberAcc.values())
    .map(({ tableSet, ...rest }) => ({
      ...rest,
      completionPercent:
        rest.totalTasks > 0 ? Math.round((rest.completedCount / rest.totalTasks) * 100) : 0,
      sourceTables: Array.from(tableSet),
    }))
    .sort((a, b) => {
      if (a.member === '(Chưa phân công)') return 1;
      if (b.member === '(Chưa phân công)') return -1;
      return b.totalTasks - a.totalTasks || a.member.localeCompare(b.member, 'vi');
    });

  // Kiểm tra trùng lặp chỉ đọc giữa các bảng (không tự ý hợp nhất)
  const idOccurrences = new Map<string, Set<QlcvSourceTable>>();
  const titleOccurrences = new Map<string, Set<QlcvSourceTable>>();
  for (const tbl of tableSummaries) {
    for (const r of tbl.records) {
      if (r.id) {
        if (!idOccurrences.has(r.id)) idOccurrences.set(r.id, new Set());
        idOccurrences.get(r.id)!.add(tbl.tableName);
      }
      const normTitle = r.title.trim().toLowerCase();
      if (normTitle && !normTitle.startsWith('(chưa có')) {
        if (!titleOccurrences.has(normTitle)) titleOccurrences.set(normTitle, new Set());
        titleOccurrences.get(normTitle)!.add(tbl.tableName);
      }
    }
  }
  const duplicateIdExamples = Array.from(idOccurrences.entries())
    .filter(([, set]) => set.size > 1)
    .map(([id]) => id);
  const duplicateTitleExamples = Array.from(titleOccurrences.entries())
    .filter(([, set]) => set.size > 1)
    .map(([title]) => title);

  const attentionRecords: NormalizedRecord[] = [];
  const overdueRecords: NormalizedRecord[] = [];
  const dueTodayRecords: NormalizedRecord[] = [];
  const dueTomorrowRecords: NormalizedRecord[] = [];

  for (const tbl of tableSummaries) {
    if (tbl.tableName === 'QLCV - Dự án') continue;
    for (const r of tbl.records) {
      if (r.isOverdue) overdueRecords.push(r);
      if (r.isDueToday) dueTodayRecords.push(r);
      if (r.isDueTomorrow) dueTomorrowRecords.push(r);
      if (
        r.isOverdue ||
        r.isDueToday ||
        r.isDueTomorrow ||
        r.category === 'waiting_or_stalled' ||
        r.isUnassigned ||
        Boolean(r.note)
      ) {
        attentionRecords.push(r);
      }
    }
  }

  const upcomingDeadlineRecords = [...overdueRecords, ...dueTodayRecords, ...dueTomorrowRecords];

  const totalProjectsCount = projects.length;
  const totalTaskRecordsAcross4Tables = tableSummaries
    .filter((t) => t.recordKind === 'task')
    .reduce((acc, t) => acc + t.loadedCount, 0);
  const totalRecordsAll5Tables = totalProjectsCount + totalTaskRecordsAcross4Tables;

  return {
    fetchedAtIso: new Date().toISOString(),
    todayYmd,
    tomorrowYmd,
    totalRecordsAll5Tables,
    totalProjectsCount,
    totalTaskRecordsAcross4Tables,
    tables: tableSummaries,
    projects,
    memberProgress,
    overdueRecords,
    dueTodayRecords,
    dueTomorrowRecords,
    upcomingDeadlineRecords,
    attentionRecords,
    latestSyncedReport,
    reminderRules,
    duplicateAudit: {
      duplicateIdCount: duplicateIdExamples.length,
      duplicateTitleCount: duplicateTitleExamples.length,
      duplicateIdExamples: duplicateIdExamples.slice(0, 5),
      duplicateTitleExamples: duplicateTitleExamples.slice(0, 5),
    },
    hasAnyError: tableSummaries.some((t) => Boolean(t.error)),
  };
}

export async function fetchTeamSummarySnapshot(
  options: { forceRefresh?: boolean } = {},
): Promise<TeamSummarySnapshot> {
  const { forceRefresh = false } = options;

  if (!forceRefresh && cachedSnapshot && Date.now() - cachedSnapshot.timestampMs < CACHE_TTL_MS) {
    return { ...cachedSnapshot.data, fromCache: true };
  }

  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = runFreshSnapshotFetch()
    .then((snapshot) => {
      if (!snapshot.hasAnyError) {
        cachedSnapshot = { data: snapshot, timestampMs: Date.now() };
      }
      return snapshot;
    })
    .finally(() => {
      inFlightPromise = null;
    });

  return inFlightPromise;
}
