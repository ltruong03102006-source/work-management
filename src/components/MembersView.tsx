'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Mail,
  Plus,
  RotateCcw,
  UserMinus,
  UserPlus,
  X,
} from 'lucide-react';
import { STATUS_COLUMNS } from '@/data/teamData';
import { MemberAvatar } from '@/components/MemberAvatar';
import { formatDateTimeVi, isOverdue } from '@/lib/dateUtils';
import { useTeamMembers } from '@/services/teamMemberService';
import { cn } from '@/lib/utils';
import type { MemberId, Task, TeamMember } from '@/types/task';

export type LeaveTaskHandling =
  | { mode: 'reassign'; targetMemberId: MemberId }
  | { mode: 'unassign' };

interface MembersViewProps {
  tasks: Task[];
  selectedAssignee?: MemberId | 'all' | 'unassigned';
  onClearMemberFilter?: () => void;
  onFilterMemberOnBoard: (memberId: MemberId) => void;
  onAddMember: (input: { fullName: string; email?: string; role?: string }) => TeamMember;
  onLeaveTeam: (memberId: MemberId, handling: LeaveTaskHandling) => void;
  onRestoreMember: (memberId: MemberId) => void;
}

export function MembersView({
  tasks,
  selectedAssignee = 'all',
  onClearMemberFilter,
  onFilterMemberOnBoard,
  onAddMember,
  onLeaveTeam,
  onRestoreMember,
}: MembersViewProps) {
  const members = useTeamMembers();
  const activeMembers = useMemo(
    () => members.filter((member) => member.isActive),
    [members],
  );
  const leftMembers = useMemo(
    () => members.filter((member) => !member.isActive),
    [members],
  );
  const filteredActiveMembers = useMemo(() => {
    if (selectedAssignee === 'all' || selectedAssignee === 'unassigned') {
      return activeMembers;
    }
    return activeMembers.filter((m) => m.id === selectedAssignee);
  }, [activeMembers, selectedAssignee]);
  const filteredLeftMembers = useMemo(() => {
    if (selectedAssignee === 'all' || selectedAssignee === 'unassigned') {
      return leftMembers;
    }
    return leftMembers.filter((m) => m.id === selectedAssignee);
  }, [leftMembers, selectedAssignee]);

  // Add member modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');

  // Leave team confirmation dialog state
  const [leavingMember, setLeavingMember] = useState<TeamMember | null>(null);
  const [handlingMode, setHandlingMode] = useState<'reassign' | 'unassign'>('reassign');
  const [targetMemberId, setTargetMemberId] = useState<MemberId>('');
  const [leaveError, setLeaveError] = useState('');

  useEffect(() => {
    if (!isFormOpen && !leavingMember) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (leavingMember) setLeavingMember(null);
        else if (isFormOpen) setIsFormOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFormOpen, leavingMember]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim()) {
      setError('Vui lòng nhập họ và tên thành viên.');
      return;
    }
    try {
      onAddMember({ fullName, email, role });
      setFullName('');
      setEmail('');
      setRole('');
      setError('');
      setIsFormOpen(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Không thể thêm thành viên.');
    }
  };

  const openLeaveDialog = (member: TeamMember) => {
    const candidates = activeMembers.filter((item) => item.id !== member.id);
    setLeavingMember(member);
    setLeaveError('');
    if (candidates.length > 0) {
      setHandlingMode('reassign');
      setTargetMemberId(candidates[0].id);
    } else {
      setHandlingMode('unassign');
      setTargetMemberId('');
    }
  };

  const handleConfirmLeave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!leavingMember) return;
    if (handlingMode === 'reassign' && !targetMemberId) {
      setLeaveError('Vui lòng chọn thành viên nhận bàn giao công việc đang mở.');
      return;
    }

    try {
      onLeaveTeam(
        leavingMember.id,
        handlingMode === 'reassign'
          ? { mode: 'reassign', targetMemberId }
          : { mode: 'unassign' },
      );
      setLeavingMember(null);
      setLeaveError('');
    } catch (cause) {
      setLeaveError(
        cause instanceof Error ? cause.message : 'Không thể cập nhật trạng thái thành viên.',
      );
    }
  };

  const leavingOpenTasksCount = leavingMember
    ? tasks.filter(
        (task) => task.assigneeIds.includes(leavingMember.id) && task.status !== 'done',
      ).length
    : 0;

  const replacementCandidates = leavingMember
    ? activeMembers.filter((item) => item.id !== leavingMember.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-2xs">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Thành viên nhóm</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {activeMembers.length} người đang hoạt động
            {leftMembers.length > 0 ? ` · ${leftMembers.length} đã rời team` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsFormOpen(true);
            setError('');
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 cursor-pointer"
        >
          <UserPlus className="h-4 w-4" />
          Thêm thành viên
        </button>
      </div>

      {/* Add member dialog */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsFormOpen(false);
          }}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-member-title"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                  <UserPlus className="h-5 w-5" />
                </span>
                <div>
                  <h3 id="add-member-title" className="text-base font-bold text-slate-900">
                    Thêm thành viên
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Thành viên mới có thể nhận và theo dõi công việc.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Đóng biểu mẫu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3.5">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">
                  Họ và tên <span className="text-rose-500">*</span>
                </span>
                <input
                  autoFocus
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh An"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">
                  Email <span className="font-normal text-slate-400">(không bắt buộc)</span>
                </span>
                <span className="relative block">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="ten@congty.com"
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                  />
                </span>
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">
                  Vai trò <span className="font-normal text-slate-400">(không bắt buộc)</span>
                </span>
                <input
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  placeholder="Ví dụ: Thiết kế, Kỹ thuật"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </label>
            </div>
            {error && (
              <p role="alert" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {error}
              </p>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Thêm vào team
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Leave team confirmation dialog */}
      {leavingMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[1px]"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLeavingMember(null);
          }}
        >
          <form
            onSubmit={handleConfirmLeave}
            className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-6 border border-slate-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-member-title"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <h3 id="leave-member-title" className="text-base font-bold text-slate-900">
                    Ngừng tham gia team
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Xác nhận cho <strong>{leavingMember.fullName}</strong> rời nhóm hiện tại
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLeavingMember(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Đóng hộp thoại"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs text-slate-700 space-y-1.5">
              <p>
                Thành viên <strong>{leavingMember.fullName}</strong> hiện đang phụ trách{' '}
                <strong className="text-slate-900 tabular-nums">
                  {leavingOpenTasksCount} công việc đang mở
                </strong>{' '}
                (chưa hoàn thành).
              </p>
              <p className="text-slate-500">
                Hồ sơ thành viên, công việc đã hoàn thành, bình luận và lịch sử cập nhật sẽ vẫn được giữ nguyên.
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              <p className="text-xs font-semibold text-slate-800">
                Chọn cách xử lý các công việc đang mở trước khi xác nhận:
              </p>

              <label
                className={cn(
                  'block rounded-xl border p-3 transition-colors cursor-pointer',
                  handlingMode === 'reassign'
                    ? 'border-indigo-300 bg-indigo-50/40'
                    : 'border-slate-200 hover:bg-slate-50',
                  replacementCandidates.length === 0 && 'opacity-50 cursor-not-allowed',
                )}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="leave-handling"
                    value="reassign"
                    autoFocus={replacementCandidates.length > 0}
                    checked={handlingMode === 'reassign'}
                    disabled={replacementCandidates.length === 0}
                    onChange={() => setHandlingMode('reassign')}
                    className="accent-indigo-600"
                  />
                  <span className="text-xs font-semibold text-slate-900">
                    Chuyển cho một thành viên khác trong team
                  </span>
                </div>

                {handlingMode === 'reassign' && replacementCandidates.length > 0 && (
                  <div className="mt-2.5 pl-6">
                    <select
                      aria-label="Chọn thành viên nhận bàn giao"
                      value={targetMemberId}
                      onChange={(event) => setTargetMemberId(event.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-indigo-400 focus:outline-none"
                    >
                      {replacementCandidates.map((candidate) => (
                        <option key={candidate.id} value={candidate.id}>
                          {candidate.name} ({candidate.fullName})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </label>

              <label
                className={cn(
                  'flex items-center gap-2 rounded-xl border p-3 transition-colors cursor-pointer',
                  handlingMode === 'unassign'
                    ? 'border-indigo-300 bg-indigo-50/40'
                    : 'border-slate-200 hover:bg-slate-50',
                )}
              >
                <input
                  type="radio"
                  name="leave-handling"
                  value="unassign"
                  checked={handlingMode === 'unassign'}
                  onChange={() => setHandlingMode('unassign')}
                  className="accent-indigo-600"
                />
                <span className="text-xs font-semibold text-slate-900">
                  Để các công việc ở trạng thái chưa phân công
                </span>
              </label>
            </div>

            {leaveError && (
              <p role="alert" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {leaveError}
              </p>
            )}

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLeavingMember(null)}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                <UserMinus className="h-4 w-4" />
                Xác nhận ngừng tham gia
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Active members grid */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Đang hoạt động ({filteredActiveMembers.length})
          </h3>
          {selectedAssignee !== 'all' && selectedAssignee !== 'unassigned' && onClearMemberFilter && (
            <button
              type="button"
              onClick={onClearMemberFilter}
              className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              Xem tất cả thành viên
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {filteredActiveMembers.map((member) => {
            const memberTasks = tasks.filter((t) => t.assigneeIds.includes(member.id));
            const overdueCount = memberTasks.filter((t) => isOverdue(t)).length;
            const isOnlyMember = activeMembers.length <= 1;

            return (
              <div
                key={member.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <MemberAvatar memberId={member.id} size="lg" />
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-slate-900 truncate">
                          {member.fullName}
                        </h2>
                        <p className="text-xs text-slate-500 truncate">{member.role}</p>
                        {member.email && (
                          <p className="text-[11px] text-slate-400 truncate mt-0.5">
                            {member.email}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Đang hoạt động
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {STATUS_COLUMNS.map((col) => {
                      const count = memberTasks.filter((t) => t.status === col.id).length;
                      return (
                        <div
                          key={col.id}
                          className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2"
                        >
                          <div className="text-[11px] text-slate-500">{col.label}</div>
                          <div className="text-lg font-bold text-slate-900 tabular-nums">
                            {count}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {overdueCount > 0 && (
                    <p className="mt-3 rounded-lg bg-rose-50 border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-700 tabular-nums">
                      Đang có {overdueCount} công việc quá hạn cần xử lý
                    </p>
                  )}
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onFilterMemberOnBoard(member.id)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors cursor-pointer"
                  >
                    Xem việc của {member.name} trên bảng
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={isOnlyMember}
                    onClick={() => openLeaveDialog(member)}
                    title={
                      isOnlyMember
                        ? 'Không thể rời vì đây là thành viên duy nhất còn lại trong team'
                        : `Cho ${member.name} ngừng tham gia team`
                    }
                    className={cn(
                      'w-full inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors',
                      isOnlyMember
                        ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                        : 'border-rose-200 bg-white text-rose-700 hover:bg-rose-50 cursor-pointer',
                    )}
                  >
                    <UserMinus className="h-3.5 w-3.5" />
                    Ngừng tham gia team
                  </button>
                  {isOnlyMember && (
                    <p className="text-[11px] text-center text-slate-400">
                      Cần giữ ít nhất 1 thành viên đang hoạt động trong team.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Left members section */}
      {filteredLeftMembers.length > 0 && (
        <section className="space-y-3">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Đã rời team ({filteredLeftMembers.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ẩn khỏi danh sách giao việc mới nhưng vẫn giữ đầy đủ tên trong việc cũ, bình luận và lịch sử cập nhật.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {filteredLeftMembers.map((member) => {
              const historicalTasksCount = tasks.filter(
                (t) => t.assigneeIds.includes(member.id) || t.createdById === member.id,
              ).length;

              return (
                <div
                  key={member.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0 opacity-80">
                        <MemberAvatar memberId={member.id} size="lg" />
                        <div className="min-w-0">
                          <h2 className="text-base font-bold text-slate-700 truncate">
                            {member.fullName}
                          </h2>
                          <p className="text-xs text-slate-500 truncate">{member.role}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-slate-200/80 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                        Đã rời team
                      </span>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-xs text-slate-600 space-y-1">
                      {member.leftAt && (
                        <div className="tabular-nums">
                          Ngày rời: <strong>{formatDateTimeVi(member.leftAt)}</strong>
                        </div>
                      )}
                      <div className="tabular-nums">
                        Dữ liệu lịch sử liên quan:{' '}
                        <strong>{historicalTasksCount} công việc</strong>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => onRestoreMember(member.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Khôi phục thành viên
                    </button>
                    <button
                      type="button"
                      onClick={() => onFilterMemberOnBoard(member.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      Xem việc lịch sử trên bảng
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
