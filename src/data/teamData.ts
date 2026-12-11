import type {
  MemberId,
  StatusColumnMeta,
  TaskPriority,
  TaskStatus,
  Team,
  TeamMember,
} from '@/types/task';

export const DEFAULT_TEAM_ID = 'team-san-pham';
export const TEAM_NAME = 'Team Sản phẩm';
export const APP_NAME = 'Redai';

export const DEFAULT_TEAM: Team = {
  id: DEFAULT_TEAM_ID,
  name: TEAM_NAME,
  memberIds: ['an', 'binh', 'chi'],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'an',
    teamId: DEFAULT_TEAM_ID,
    name: 'An',
    fullName: 'Nguyễn Minh An',
    role: 'Trưởng nhóm & Sản phẩm',
    initials: 'AN',
    avatarBg: 'bg-indigo-600',
    avatarText: 'text-white',
    ringColor: 'ring-indigo-300',
    isActive: true,
    leftAt: null,
  },
  {
    id: 'binh',
    teamId: DEFAULT_TEAM_ID,
    name: 'Bình',
    fullName: 'Trần Quốc Bình',
    role: 'Kỹ thuật & Tích hợp',
    initials: 'BÌ',
    avatarBg: 'bg-emerald-600',
    avatarText: 'text-white',
    ringColor: 'ring-emerald-300',
    isActive: true,
    leftAt: null,
  },
  {
    id: 'chi',
    teamId: DEFAULT_TEAM_ID,
    name: 'Chi',
    fullName: 'Lê Thảo Chi',
    role: 'Thiết kế & Vận hành',
    initials: 'CH',
    avatarBg: 'bg-amber-500',
    avatarText: 'text-white',
    ringColor: 'ring-amber-300',
    isActive: true,
    leftAt: null,
  },
];

export const MEMBER_MAP: Record<MemberId, TeamMember> = TEAM_MEMBERS.reduce(
  (acc, member) => {
    acc[member.id] = member;
    return acc;
  },
  {} as Record<MemberId, TeamMember>,
);

export function isValidTeamMember(
  memberId: MemberId | null | undefined,
  teamId = DEFAULT_TEAM_ID,
): boolean {
  if (!memberId) return false;
  const member = MEMBER_MAP[memberId];
  return Boolean(member && member.teamId === teamId);
}

export const STATUS_COLUMNS: StatusColumnMeta[] = [
  {
    id: 'todo',
    label: 'Cần làm',
    shortDesc: 'Việc mới lên kế hoạch, sẵn sàng bắt đầu',
    dotClass: 'bg-slate-400',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    headerBgClass: 'bg-slate-50/90 border-slate-200/80',
    dropRingClass: 'ring-2 ring-slate-400 bg-slate-50/80',
  },
  {
    id: 'in_progress',
    label: 'Đang làm',
    shortDesc: 'Đang được thực hiện trong ngày',
    dotClass: 'bg-blue-500',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    headerBgClass: 'bg-blue-50/70 border-blue-200/70',
    dropRingClass: 'ring-2 ring-blue-400 bg-blue-50/50',
  },
  {
    id: 'waiting',
    label: 'Đang chờ',
    shortDesc: 'Chờ phản hồi, duyệt hoặc đầu vào bên ngoài',
    dotClass: 'bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    headerBgClass: 'bg-amber-50/80 border-amber-200/80',
    dropRingClass: 'ring-2 ring-amber-400 bg-amber-50/50',
  },
  {
    id: 'done',
    label: 'Hoàn thành',
    shortDesc: 'Đã xong và nghiệm thu',
    dotClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    headerBgClass: 'bg-emerald-50/70 border-emerald-200/70',
    dropRingClass: 'ring-2 ring-emerald-400 bg-emerald-50/50',
  },
];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'Cần làm',
  in_progress: 'Đang làm',
  waiting: 'Đang chờ',
  done: 'Hoàn thành',
};

export const PRIORITY_META: Record<
  TaskPriority,
  { label: string; badgeClass: string; dotClass: string }
> = {
  high: {
    label: 'Cao',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    dotClass: 'bg-rose-500',
  },
  normal: {
    label: 'Bình thường',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    dotClass: 'bg-sky-500',
  },
  low: {
    label: 'Thấp',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
    dotClass: 'bg-slate-400',
  },
};

export const TASK_CATEGORIES = [
  'Khách hàng',
  'Kỹ thuật',
  'Thiết kế',
  'Vận hành',
  'Nội dung',
] as const;

export const CATEGORY_BADGE_MAP: Record<string, string> = {
  'Khách hàng': 'bg-violet-50 text-violet-700 border-violet-200',
  'Kỹ thuật': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  'Thiết kế': 'bg-pink-50 text-pink-700 border-pink-200',
  'Vận hành': 'bg-orange-50 text-orange-700 border-orange-200',
  'Nội dung': 'bg-teal-50 text-teal-700 border-teal-200',
};
