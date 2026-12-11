import { useMemo, useSyncExternalStore } from 'react';
import { DEFAULT_TEAM_ID, TEAM_MEMBERS } from '@/data/teamData';
import type { MemberId, TeamMember } from '@/types/task';

const STORAGE_KEY = 'redai_team_members_v1';
const colors = [
  ['bg-fuchsia-600', 'ring-fuchsia-300'],
  ['bg-cyan-600', 'ring-cyan-300'],
  ['bg-violet-600', 'ring-violet-300'],
  ['bg-rose-600', 'ring-rose-300'],
  ['bg-teal-600', 'ring-teal-300'],
];

let snapshot: TeamMember[] = TEAM_MEMBERS;
const listeners = new Set<() => void>();

function publish(members: TeamMember[]) {
  snapshot = members;
  listeners.forEach((listener) => listener());
}

function normalizeMember(raw: Partial<TeamMember>): TeamMember {
  const isActive = raw.isActive !== false;
  return {
    id: raw.id || `member-${Date.now()}`,
    teamId: raw.teamId || DEFAULT_TEAM_ID,
    name: raw.name || raw.fullName || 'Thành viên',
    fullName: raw.fullName || raw.name || 'Thành viên',
    email: raw.email,
    role: raw.role || 'Thành viên',
    initials: raw.initials || 'TV',
    avatarBg: raw.avatarBg || 'bg-slate-600',
    avatarText: raw.avatarText || 'text-white',
    ringColor: raw.ringColor || 'ring-slate-300',
    isActive,
    leftAt: isActive ? null : raw.leftAt || new Date().toISOString(),
  };
}

function readSavedMembers(): TeamMember[] {
  if (typeof window === 'undefined') return [];
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (member): member is Partial<TeamMember> =>
          Boolean(member && typeof member === 'object' && typeof (member as Partial<TeamMember>).id === 'string'),
      )
      .map((member) => normalizeMember(member));
  } catch {
    return [];
  }
}

function persistMembers(members: TeamMember[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export interface NewTeamMemberInput {
  fullName: string;
  email?: string;
  role?: string;
}

export const teamMemberService = {
  getSnapshot: () => snapshot,
  getServerSnapshot: () => TEAM_MEMBERS,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  loadMembers(): TeamMember[] {
    const saved = readSavedMembers();
    const savedById = new Map(saved.map((item) => [item.id, item]));

    const mergedSeeds = TEAM_MEMBERS.map((seed) => {
      const override = savedById.get(seed.id);
      if (!override) return seed;
      return normalizeMember({
        ...seed,
        isActive: override.isActive,
        leftAt: override.leftAt,
      });
    });

    const extraMembers = saved.filter(
      (item) => !TEAM_MEMBERS.some((seed) => seed.id === item.id),
    );

    return [...mergedSeeds, ...extraMembers];
  },

  initialize(): TeamMember[] {
    const members = this.loadMembers();
    publish(members);
    return members;
  },

  findMember(id: MemberId): TeamMember | undefined {
    return this.loadMembers().find((member) => member.id === id);
  },

  /** Checks whether member belongs to the team (including left members for historical records). */
  isMember(id: MemberId | null | undefined, teamId = DEFAULT_TEAM_ID): boolean {
    return Boolean(
      id && this.loadMembers().some((member) => member.id === id && member.teamId === teamId),
    );
  },

  /** Checks whether member is currently active in the team (for new assignments & active actions). */
  isActiveMember(id: MemberId | null | undefined, teamId = DEFAULT_TEAM_ID): boolean {
    return Boolean(
      id &&
        this.loadMembers().some(
          (member) => member.id === id && member.teamId === teamId && member.isActive,
        ),
    );
  },

  getActiveMembers(teamId = DEFAULT_TEAM_ID): TeamMember[] {
    return this.loadMembers().filter(
      (member) => member.teamId === teamId && member.isActive,
    );
  },

  addMember(input: NewTeamMemberInput): TeamMember {
    const current = this.loadMembers();
    const fullName = input.fullName.trim().replace(/\s+/g, ' ');
    const email = input.email?.trim().toLowerCase() || undefined;
    if (
      current.some(
        (member) =>
          member.fullName.toLocaleLowerCase('vi') === fullName.toLocaleLowerCase('vi'),
      )
    ) {
      throw new Error('Tên thành viên này đã có trong team.');
    }
    if (email && current.some((member) => member.email?.toLowerCase() === email)) {
      throw new Error('Email này đã được dùng trong team.');
    }
    const nameParts = fullName.split(' ');
    const initials = nameParts
      .slice(-2)
      .map((part) => part[0])
      .join('')
      .toLocaleUpperCase('vi');
    const [avatarBg, ringColor] = colors[current.length % colors.length];
    const member: TeamMember = {
      id: `member-${globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)}`,
      teamId: DEFAULT_TEAM_ID,
      name: nameParts[nameParts.length - 1] || fullName,
      fullName,
      email,
      role: input.role?.trim() || 'Thành viên',
      initials,
      avatarBg,
      avatarText: 'text-white',
      ringColor,
      isActive: true,
      leftAt: null,
    };
    const members = [...current, member];
    persistMembers(members);
    publish(members);
    return member;
  },

  leaveTeam(memberId: MemberId): TeamMember {
    const current = this.loadMembers();
    const target = current.find((member) => member.id === memberId);
    if (!target) {
      throw new Error('Không tìm thấy thành viên này trong team.');
    }
    if (!target.isActive) {
      throw new Error(`${target.name} đã rời team trước đó.`);
    }
    const activeMembers = current.filter(
      (member) => member.teamId === target.teamId && member.isActive,
    );
    if (activeMembers.length <= 1) {
      throw new Error(
        'Không thể ngừng tham gia vì đây là thành viên duy nhất còn lại trong team.',
      );
    }

    const now = new Date().toISOString();
    const updatedTarget: TeamMember = {
      ...target,
      isActive: false,
      leftAt: now,
    };
    const nextMembers = current.map((member) =>
      member.id === memberId ? updatedTarget : member,
    );
    persistMembers(nextMembers);
    publish(nextMembers);
    return updatedTarget;
  },

  restoreMember(memberId: MemberId): TeamMember {
    const current = this.loadMembers();
    const target = current.find((member) => member.id === memberId);
    if (!target) {
      throw new Error('Không tìm thấy hồ sơ thành viên.');
    }
    if (target.isActive) {
      return target;
    }

    const restored: TeamMember = {
      ...target,
      isActive: true,
      leftAt: null,
    };
    const nextMembers = current.map((member) =>
      member.id === memberId ? restored : member,
    );
    persistMembers(nextMembers);
    publish(nextMembers);
    return restored;
  },
};

export function useTeamMembers(): TeamMember[] {
  return useSyncExternalStore(
    teamMemberService.subscribe,
    teamMemberService.getSnapshot,
    teamMemberService.getServerSnapshot,
  );
}

export function useActiveTeamMembers(): TeamMember[] {
  const members = useTeamMembers();
  return useMemo(() => members.filter((member) => member.isActive), [members]);
}
