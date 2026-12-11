'use client';

import React from 'react';
import { User } from 'lucide-react';
import { useTeamMembers } from '@/services/teamMemberService';
import { cn } from '@/lib/utils';
import type { MemberId } from '@/types/task';

interface MemberAvatarProps {
  memberId: MemberId | null;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showName?: boolean;
  isSelected?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<MemberAvatarProps['size']>, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-10 w-10 text-sm',
};

const AVATAR_HEX_COLORS: Record<string, string> = {
  'bg-indigo-600': '#4f46e5',
  'bg-emerald-600': '#059669',
  'bg-amber-500': '#f59e0b',
  'bg-fuchsia-600': '#c026d3',
  'bg-cyan-600': '#0891b2',
  'bg-violet-600': '#7c3aed',
  'bg-rose-600': '#e11d48',
  'bg-teal-600': '#0d9488',
  'bg-slate-600': '#475569',
  'bg-slate-500': '#64748b',
};

function resolveAvatarColor(avatarBg: string): string {
  return AVATAR_HEX_COLORS[avatarBg] ?? '#4f46e5';
}

export function MemberAvatar({
  memberId,
  size = 'sm',
  showName = false,
  isSelected = false,
  className,
}: MemberAvatarProps) {
  const members = useTeamMembers();
  if (!memberId) {
    return (
      <span className={cn('inline-flex items-center gap-1.5', className)}>
        <span
          className={cn(
            'inline-flex items-center justify-center rounded-full border border-dashed border-slate-300 bg-slate-100 text-slate-500 shrink-0',
            SIZE_CLASSES[size],
          )}
          title="Chưa phân công"
        >
          <User className="h-3.5 w-3.5" />
        </span>
        {showName && (
          <span className="text-xs font-medium text-amber-700">Chưa giao</span>
        )}
      </span>
    );
  }

  const member = members.find((item) => item.id === memberId);
  if (!member) {
    return (
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-full bg-slate-500 font-semibold text-white',
          SIZE_CLASSES[size],
          className,
        )}
        title="Thành viên"
        aria-label="Thành viên"
      >
        {memberId.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  return (
    <span className={cn('inline-flex items-center gap-1.5', !member.isActive && 'opacity-75', className)}>
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-full font-semibold tracking-tight shrink-0 select-none shadow-xs',
          SIZE_CLASSES[size],
          member.avatarBg,
          member.avatarText,
          isSelected && `ring-2 ring-offset-2 ${member.ringColor}`,
        )}
        style={{
          backgroundColor: resolveAvatarColor(member.avatarBg),
          color: '#ffffff',
        }}
        title={`${member.fullName} — ${member.role}${member.isActive ? '' : ' (đã rời team)'}`}
      >
        {member.initials}
      </span>
      {showName && (
        <span className="text-xs font-medium text-slate-700 truncate">
          {member.name}
          {!member.isActive && (
            <span className="ml-1 text-[10px] font-normal text-slate-400">(đã rời)</span>
          )}
        </span>
      )}
    </span>
  );
}

interface MemberAvatarGroupProps {
  assigneeIds: MemberId[];
  size?: 'xs' | 'sm' | 'md';
  maxVisible?: number;
  className?: string;
}

export function MemberAvatarGroup({
  assigneeIds,
  size = 'xs',
  maxVisible = 3,
  className,
}: MemberAvatarGroupProps) {
  const members = useTeamMembers();

  if (assigneeIds.length === 0) {
    return <MemberAvatar memberId={null} size={size} showName className={className} />;
  }

  if (assigneeIds.length === 1) {
    return (
      <MemberAvatar
        memberId={assigneeIds[0]}
        size={size}
        showName
        className={className}
      />
    );
  }

  const resolved = assigneeIds.map((id) => {
    const found = members.find((m) => m.id === id);
    return {
      id,
      name: found ? (found.isActive ? found.name : `${found.name} (đã rời)`) : id,
      fullName: found?.fullName ?? id,
      initials: found?.initials ?? id.slice(0, 2).toUpperCase(),
      avatarBg: found?.avatarBg ?? 'bg-slate-500',
      avatarText: found?.avatarText ?? 'text-white',
      isActive: found?.isActive ?? true,
    };
  });

  const visibleAvatars = resolved.slice(0, maxVisible);
  const extraCount = resolved.length - visibleAvatars.length;
  const namesSummary =
    resolved.length <= 2
      ? resolved.map((m) => m.name).join(', ')
      : `${resolved
          .slice(0, 2)
          .map((m) => m.name)
          .join(', ')} +${resolved.length - 2}`;

  return (
    <span
      className={cn('inline-flex items-center gap-1.5 min-w-0', className)}
      title={resolved.map((m) => m.fullName).join(', ')}
    >
      <span className="inline-flex items-center -space-x-1.5 shrink-0">
        {visibleAvatars.map((m) => (
          <span
            key={m.id}
            className={cn(
              'inline-flex items-center justify-center rounded-full font-semibold tracking-tight select-none ring-2 ring-white shadow-2xs',
              SIZE_CLASSES[size],
              m.avatarBg,
              m.avatarText,
              !m.isActive && 'opacity-75',
            )}
            style={{
              backgroundColor: resolveAvatarColor(m.avatarBg),
              color: '#ffffff',
            }}
          >
            {m.initials}
          </span>
        ))}
        {extraCount > 0 && (
          <span
            className={cn(
              'inline-flex items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-700 ring-2 ring-white',
              SIZE_CLASSES[size],
            )}
          >
            +{extraCount}
          </span>
        )}
      </span>
      <span className="text-xs font-medium text-slate-700 truncate">
        {namesSummary}
      </span>
    </span>
  );
}
