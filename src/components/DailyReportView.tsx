'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock3,
  PlayCircle,
  UserPlus,
} from 'lucide-react';
import { PRIORITY_META, STATUS_LABELS } from '@/data/teamData';
import { useTeamMembers } from '@/services/teamMemberService';
import { MemberAvatar, MemberAvatarGroup } from '@/components/MemberAvatar';
import {
  formatDateVi,
  formatHeaderDateVi,
  isCompletedToday,
  isDueToday,
  isOverdue,
} from '@/lib/dateUtils';
import { cn } from '@/lib/utils';
import type { MemberId, Task } from '@/types/task';

interface DailyReportViewProps {
  tasks: Task[];
  selectedAssignee?: MemberId | 'all' | 'unassigned';
  onSelectTask: (task: Task) => void;
}

type GroupMode = 'standup' | 'member';

export function DailyReportView({
  tasks,
  selectedAssignee = 'all',
  onSelectTask,
}: DailyReportViewProps) {
  const members = useTeamMembers();
  const activeMembers = members.filter((m) => m.isActive);
  const scopedTasks =
    selectedAssignee === 'all'
      ? tasks
      : selectedAssignee === 'unassigned'
        ? tasks.filter((t) => t.assigneeIds.length === 0)
        : tasks.filter((t) => t.assigneeIds.includes(selectedAssignee));

  const visibleActiveMembers =
    selectedAssignee === 'all'
      ? activeMembers
      : selectedAssignee === 'unassigned'
        ? []
        : activeMembers.filter((m) => m.id === selectedAssignee);

  const reportMembers = members.filter(
    (m) =>
      (selectedAssignee === 'all' || m.id === selectedAssignee) &&
      (m.isActive ||
        scopedTasks.some(
          (t) =>
            t.assigneeIds.includes(m.id) &&
            (t.status !== 'done' || isCompletedToday(t)),
        )),
  );
  const [groupMode, setGroupMode] = useState<GroupMode>('standup');

  const completedToday = scopedTasks.filter((t) => isCompletedToday(t));
  const inProgressTasks = scopedTasks.filter((t) => t.status === 'in_progress');
  const dueTodayTasks = scopedTasks.filter((t) => isDueToday(t));
  const overdueTasks = scopedTasks.filter((t) => isOverdue(t));
  const waitingTasks = scopedTasks.filter((t) => t.status === 'waiting');
  const unassignedTasks = scopedTasks.filter(
    (t) => t.assigneeIds.length === 0 && t.status !== 'done',
  );

  return (
    <div className="space-y-5">
      {/* Standup summary header + group switch */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Điểm tin họp đầu ngày · {formatHeaderDateVi()}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Quét nhanh việc xong hôm nay, việc đang chạy, việc trễ hạn, đang chờ và việc chưa có người nhận.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setGroupMode('standup')}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              groupMode === 'standup'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            Nhóm theo trạng thái
          </button>
          <button
            type="button"
            onClick={() => setGroupMode('member')}
            className={cn(
              'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              groupMode === 'member'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            Nhóm theo thành viên
          </button>
        </div>
      </div>

      {groupMode === 'standup' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* 1. Đến hạn hôm nay */}
          <ReportSection
            title="Việc đến hạn hôm nay"
            count={dueTodayTasks.length}
            icon={CalendarClock}
            tone="orange"
            emptyText="Không có công việc nào đến hạn trong hôm nay."
            tasks={dueTodayTasks}
            onSelectTask={onSelectTask}
          />

          {/* 2. Việc mỗi thành viên đang làm */}
          <section className="rounded-2xl border border-blue-200/80 bg-white p-4 sm:p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <PlayCircle className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Việc mỗi thành viên đang làm
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tổng cộng {inProgressTasks.length} việc đang thực hiện
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {visibleActiveMembers.length === 0 ? (
                <p className="text-xs text-slate-400">
                  Không có thành viên phù hợp bộ lọc hiện tại.
                </p>
              ) : (
                visibleActiveMembers.map((member) => {
                  const memberDoing = inProgressTasks.filter(
                    (t) => t.assigneeIds.includes(member.id),
                  );
                  return (
                    <div
                      key={member.id}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <MemberAvatar memberId={member.id} size="xs" showName />
                        <span className="text-xs font-semibold text-blue-700 tabular-nums">
                          {memberDoing.length} việc
                        </span>
                      </div>
                      {memberDoing.length === 0 ? (
                        <p className="text-xs text-slate-400">
                          Chưa có việc nào ở trạng thái Đang làm.
                        </p>
                      ) : (
                        <ul className="space-y-1.5">
                          {memberDoing.map((t) => (
                            <TaskReportRow
                              key={t.id}
                              task={t}
                              onClick={() => onSelectTask(t)}
                            />
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* 3. Đã quá hạn */}
          <ReportSection
            title="Việc đã quá hạn"
            count={overdueTasks.length}
            icon={AlertTriangle}
            tone="rose"
            emptyText="Không có công việc nào bị quá hạn."
            tasks={overdueTasks}
            onSelectTask={onSelectTask}
          />

          {/* 4. Đang chờ & lý do chờ */}
          <ReportSection
            title="Việc đang chờ và lý do chờ"
            count={waitingTasks.length}
            icon={Clock3}
            tone="amber"
            emptyText="Hiện không có việc nào bị kẹt ở trạng thái Đang chờ."
            tasks={waitingTasks}
            onSelectTask={onSelectTask}
            showWaitingReason
          />

          {/* 5. Mới tạo nhưng chưa có người phụ trách */}
          <ReportSection
            title="Việc mới tạo chưa có người phụ trách"
            count={unassignedTasks.length}
            icon={UserPlus}
            tone="indigo"
            emptyText="Tất cả công việc đang mở đều đã có người phụ trách."
            tasks={unassignedTasks}
            onSelectTask={onSelectTask}
          />

          {/* 6. Đã hoàn thành hôm nay */}
          <ReportSection
            title="Việc đã hoàn thành hôm nay"
            count={completedToday.length}
            icon={CheckCircle2}
            tone="emerald"
            emptyText="Chưa có công việc nào được đánh dấu hoàn thành hôm nay."
            tasks={completedToday}
            onSelectTask={onSelectTask}
          />
        </div>
      ) : (
        /* Group by member + unassigned */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {reportMembers.map((member) => {
            const memberTasks = scopedTasks.filter((t) => t.assigneeIds.includes(member.id));
            const activeTasks = memberTasks.filter((t) => t.status !== 'done');
            const doneToday = memberTasks.filter((t) => isCompletedToday(t));

            return (
              <section
                key={member.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <MemberAvatar memberId={member.id} size="md" />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-sm font-bold text-slate-900">
                          {member.fullName}
                        </h3>
                        {!member.isActive && (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                            Đã rời team
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{member.role}</p>
                    </div>
                  </div>
                  <div className="text-right text-xs tabular-nums">
                    <span className="font-semibold text-slate-800">
                      {activeTasks.length} việc đang mở
                    </span>
                    <p className="text-emerald-700">{doneToday.length} xong hôm nay</p>
                  </div>
                </div>

                {activeTasks.length === 0 && doneToday.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">
                    Chưa có công việc nào được giao cho {member.name}.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {[...activeTasks, ...doneToday].map((t) => (
                      <TaskReportRow
                        key={t.id}
                        task={t}
                        onClick={() => onSelectTask(t)}
                        showStatus
                        showWaitingReason={t.status === 'waiting'}
                      />
                    ))}
                  </ul>
                )}
              </section>
            );
          })}

          {(selectedAssignee === 'all' || selectedAssignee === 'unassigned') && (
            <ReportSection
              title="Việc chưa có người phụ trách"
              count={unassignedTasks.length}
              icon={UserPlus}
              tone="indigo"
              emptyText="Không có công việc nào bị bỏ trống người phụ trách."
              tasks={unassignedTasks}
              onSelectTask={onSelectTask}
            />
          )}
        </div>
      )}
    </div>
  );
}

const TONE_CLASSES = {
  rose: {
    border: 'border-rose-200',
    iconBox: 'bg-rose-50 text-rose-700',
    badge: 'bg-rose-100 text-rose-700',
  },
  orange: {
    border: 'border-orange-200',
    iconBox: 'bg-orange-50 text-orange-700',
    badge: 'bg-orange-100 text-orange-800',
  },
  amber: {
    border: 'border-amber-200',
    iconBox: 'bg-amber-50 text-amber-800',
    badge: 'bg-amber-100 text-amber-800',
  },
  indigo: {
    border: 'border-indigo-200',
    iconBox: 'bg-indigo-50 text-indigo-700',
    badge: 'bg-indigo-100 text-indigo-700',
  },
  emerald: {
    border: 'border-emerald-200',
    iconBox: 'bg-emerald-50 text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-700',
  },
} as const;

function ReportSection({
  title,
  count,
  icon: Icon,
  tone,
  emptyText,
  tasks,
  onSelectTask,
  showWaitingReason = false,
}: {
  title: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
  tone: keyof typeof TONE_CLASSES;
  emptyText: string;
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  showWaitingReason?: boolean;
}) {
  const styles = TONE_CLASSES[tone];
  return (
    <section
      className={cn(
        'rounded-2xl border bg-white p-4 sm:p-5 shadow-2xs',
        styles.border,
      )}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center rounded-xl shrink-0',
              styles.iconBox,
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
          <h3 className="text-sm font-bold text-slate-900">{title}</h3>
        </div>
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums',
            styles.badge,
          )}
        >
          {count}
        </span>
      </div>

      {tasks.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-500">
          {emptyText}
        </p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <TaskReportRow
              key={task.id}
              task={task}
              onClick={() => onSelectTask(task)}
              showStatus
              showWaitingReason={showWaitingReason}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

function TaskReportRow({
  task,
  onClick,
  showStatus = false,
  showWaitingReason = false,
}: {
  task: Task;
  onClick: () => void;
  showStatus?: boolean;
  showWaitingReason?: boolean;
}) {
  const overdue = isOverdue(task);
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 hover:border-indigo-300 hover:bg-indigo-50/20 transition-colors cursor-pointer"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-semibold text-slate-900">
            {task.title}
          </span>
          <span
            className={cn(
              'rounded-full border px-2 py-0.5 text-[10px] font-semibold shrink-0',
              PRIORITY_META[task.priority].badgeClass,
            )}
          >
            {PRIORITY_META[task.priority].label}
          </span>
        </div>

        {showWaitingReason && (
          <p className="mt-1.5 rounded-lg bg-amber-50 border border-amber-200/80 px-2 py-1 text-xs text-amber-900">
            Lý do chờ: {task.waitingNote || 'Chưa cập nhật ghi chú chờ'}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <MemberAvatarGroup assigneeIds={task.assigneeIds} size="xs" />
          <div className="flex items-center gap-2 tabular-nums">
            {showStatus && (
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-700">
                {STATUS_LABELS[task.status]}
              </span>
            )}
            <span className={cn(overdue && 'font-semibold text-rose-600')}>
              Hạn: {formatDateVi(task.dueDate)}
              {overdue ? ' (Quá hạn)' : ''}
            </span>
          </div>
        </div>
      </button>
    </li>
  );
}
