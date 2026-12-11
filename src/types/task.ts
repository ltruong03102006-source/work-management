export type TaskStatus = 'todo' | 'in_progress' | 'waiting' | 'done';

export type TaskPriority = 'high' | 'normal' | 'low';

export type MemberId = string;

export type NavView = 'dashboard' | 'board' | 'daily_report' | 'team_activity' | 'members';

export interface Team {
  id: string;
  name: string;
  memberIds: MemberId[];
}

export interface TeamMember {
  id: MemberId;
  teamId: string;
  name: string;
  fullName: string;
  email?: string;
  role: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  ringColor: string;
  isActive: boolean;
  leftAt: string | null; // ISO string when member left the team
}

export interface TaskFieldChange {
  field:
    | 'title'
    | 'description'
    | 'status'
    | 'priority'
    | 'assigneeIds'
    | 'dueDate'
    | 'category'
    | 'waitingNote';
  fieldLabel: string;
  oldValue: string | null;
  newValue: string | null;
}

export interface TaskHistoryEntry {
  id: string;
  actorId: MemberId;
  actorName: string;
  action: string;
  changes?: TaskFieldChange[];
  timestamp: string; // ISO string
}

export interface TaskComment {
  id: string;
  authorId: MemberId;
  authorName: string;
  content: string;
  createdAt: string; // ISO string
}

export interface TaskAttachment {
  id: string;
  name: string;
  sizeLabel: string;
  url?: string;
  uploadedById: MemberId;
  createdAt: string; // ISO string
}

export interface Task {
  id: string;
  teamId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdById: MemberId;
  assigneeIds: MemberId[];
  startDate?: string | null; // YYYY-MM-DD
  dueDate: string | null; // YYYY-MM-DD
  category?: string;
  waitingNote?: string;
  attachments: TaskAttachment[];
  attachmentsCount: number;
  comments: TaskComment[];
  history: TaskHistoryEntry[];
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
  completedAt?: string | null; // ISO string
  completedById?: MemberId | null;
}

export interface TaskFilters {
  search: string;
  assigneeId: MemberId | 'all' | 'unassigned';
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  onlyOverdue: boolean;
  onlyDueToday: boolean;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeIds: MemberId[];
  startDate?: string | null;
  dueDate: string | null;
  category?: string;
  waitingNote?: string;
  teamId?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assigneeIds?: MemberId[];
  startDate?: string | null;
  dueDate?: string | null;
  category?: string;
  waitingNote?: string;
}

export interface StatusColumnMeta {
  id: TaskStatus;
  label: string;
  shortDesc: string;
  dotClass: string;
  badgeClass: string;
  headerBgClass: string;
  dropRingClass: string;
}
