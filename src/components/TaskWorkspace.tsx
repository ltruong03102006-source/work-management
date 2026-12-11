'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { STATUS_LABELS } from '@/data/teamData';
import { DashboardView } from '@/components/dashboard/DashboardView';
import { HeaderBar } from '@/components/HeaderBar';
import { KanbanBoard } from '@/components/KanbanBoard';
import { MembersView, type LeaveTaskHandling } from '@/components/MembersView';
import { type OverviewMetrics } from '@/components/OverviewStrip';
import { DailyReportView } from '@/components/DailyReportView';
import { TeamActivityView } from '@/components/activity/TeamActivityView';
import { Sidebar } from '@/components/Sidebar';
import { TaskFormModal } from '@/components/TaskFormModal';
import {
  isCompletedToday,
  isDueToday,
  isOverdue,
} from '@/lib/dateUtils';
import { taskService } from '@/services/taskService';
import { teamMemberService, useTeamMembers } from '@/services/teamMemberService';
import type {
  CreateTaskInput,
  MemberId,
  NavView,
  Task,
  TaskFilters,
  TaskStatus,
  UpdateTaskInput,
} from '@/types/task';

const DEFAULT_FILTERS: TaskFilters = {
  search: '',
  assigneeId: 'all',
  status: 'all',
  priority: 'all',
  onlyOverdue: false,
  onlyDueToday: false,
};

export function TaskWorkspace() {
  const members = useTeamMembers();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeActorId, setActiveActorId] = useState<MemberId>('an');
  const [activeView, setActiveView] = useState<NavView>('board');
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [modalDefaultStatus, setModalDefaultStatus] = useState<TaskStatus>('todo');
  const [modalDefaultDueDate, setModalDefaultDueDate] = useState<string | undefined>(
    undefined,
  );
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const reloadWorkspaceData = () => {
    try {
      setLoadError(null);
      teamMemberService.initialize();
      setTasks(taskService.loadTasks());
      setActiveActorId(taskService.loadActiveActor());
    } catch (cause) {
      setLoadError(
        cause instanceof Error
          ? cause.message
          : 'Không thể nạp dữ liệu từ trình duyệt.',
      );
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    reloadWorkspaceData();
    try {
      if (window.localStorage.getItem('redai_sidebar_collapsed_v1') === 'true') {
        setIsSidebarCollapsed(true);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleToggleSidebarCollapse = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('redai_sidebar_collapsed_v1', String(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) ?? null,
    [tasks, selectedTaskId],
  );

  const overviewMetrics: OverviewMetrics = useMemo(() => {
    let todo = 0;
    let inProgress = 0;
    let waiting = 0;
    let completedToday = 0;
    let dueOrOverdue = 0;
    let overdueOnly = 0;

    for (const task of tasks) {
      if (task.status === 'todo') todo += 1;
      if (task.status === 'in_progress') inProgress += 1;
      if (task.status === 'waiting') waiting += 1;
      if (isCompletedToday(task)) completedToday += 1;

      const overdue = isOverdue(task);
      const dueToday = isDueToday(task);
      if (overdue) overdueOnly += 1;
      if (overdue || dueToday) dueOrOverdue += 1;
    }

    return { todo, inProgress, waiting, completedToday, dueOrOverdue, overdueOnly };
  }, [tasks]);

  const unassignedCount = useMemo(
    () => tasks.filter((t) => t.assigneeIds.length === 0 && t.status !== 'done').length,
    [tasks],
  );

  const filteredTasks = useMemo(() => {
    const keyword = filters.search.trim().toLowerCase();

    return tasks.filter((task) => {
      if (filters.assigneeId === 'unassigned' && task.assigneeIds.length > 0) {
        return false;
      }
      if (
        filters.assigneeId !== 'all' &&
        filters.assigneeId !== 'unassigned' &&
        !task.assigneeIds.includes(filters.assigneeId)
      ) {
        return false;
      }
      if (filters.status !== 'all' && task.status !== filters.status) {
        return false;
      }
      if (filters.priority !== 'all' && task.priority !== filters.priority) {
        return false;
      }
      if (filters.onlyOverdue && !isOverdue(task)) {
        return false;
      }
      if (filters.onlyDueToday && !isDueToday(task)) {
        return false;
      }
      if (keyword) {
        const assigneeName =
          task.assigneeIds.length > 0
            ? task.assigneeIds
                .map((id) => members.find((member) => member.id === id)?.name ?? '')
                .join(' ')
                .toLowerCase()
            : 'chưa giao chưa phân công';
        const haystack = [
          task.title,
          task.description,
          task.category ?? '',
          task.waitingNote ?? '',
          assigneeName,
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(keyword)) {
          return false;
        }
      }
      return true;
    });
  }, [tasks, filters, members]);

  const hasActiveFilter =
    Boolean(filters.search.trim()) ||
    filters.assigneeId !== 'all' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    filters.onlyOverdue ||
    filters.onlyDueToday;

  const handleChangeActor = (memberId: MemberId) => {
    setActiveActorId(memberId);
    taskService.saveActiveActor(memberId);
    toast.info(`Đã chuyển người thao tác sang ${members.find((member) => member.id === memberId)?.name ?? 'thành viên'}`);
  };

  const handleToggleMemberFilter = (memberId: MemberId) => {
    setFilters((prev) => ({
      ...prev,
      assigneeId:
        memberId === 'all'
          ? 'all'
          : prev.assigneeId === memberId
            ? 'all'
            : memberId,
    }));
  };

  const handleOpenCreateModal = (
    defaultStatus: TaskStatus = 'todo',
    defaultDueDate?: string,
  ) => {
    setModalMode('create');
    setModalDefaultStatus(defaultStatus);
    setModalDefaultDueDate(defaultDueDate);
    setSelectedTaskId(null);
    setModalOpen(true);
  };

  const handleSelectTask = (task: Task) => {
    setModalMode('edit');
    setSelectedTaskId(task.id);
    setModalOpen(true);
  };

  const handleCreateTask = (input: CreateTaskInput) => {
    const { tasks: nextTasks, created } = taskService.createTask(
      tasks,
      input,
      activeActorId,
    );
    setTasks(nextTasks);
    setModalOpen(false);
    toast.success(`Đã tạo công việc "${created.title}"`);
  };

  const handleUpdateTask = (taskId: string, patch: UpdateTaskInput) => {
    const { tasks: nextTasks, updated } = taskService.updateTask(
      tasks,
      taskId,
      patch,
      activeActorId,
    );
    setTasks(nextTasks);
    setModalOpen(false);
    if (updated) {
      toast.success(`Đã cập nhật công việc "${updated.title}"`);
    }
  };

  const handleMoveStatus = (taskId: string, targetStatus: TaskStatus) => {
    const { tasks: nextTasks, updated } = taskService.moveTaskStatus(
      tasks,
      taskId,
      targetStatus,
      activeActorId,
    );
    setTasks(nextTasks);
    if (updated) {
      if (targetStatus === 'waiting' && !updated.waitingNote) {
        toast.success(`Đã chuyển "${updated.title}" sang Đang chờ`, {
          description: 'Nhấn vào thẻ để bổ sung lý do chờ phản hồi.',
        });
      } else {
        toast.success(
          `Đã chuyển "${updated.title}" sang ${STATUS_LABELS[targetStatus]}`,
        );
      }
    }
  };

  const handleAddComment = (taskId: string, content: string) => {
    const { tasks: nextTasks, updated } = taskService.addComment(
      tasks,
      taskId,
      content,
      activeActorId,
    );
    setTasks(nextTasks);
    if (updated) {
      toast.success('Đã thêm ghi chú trao đổi');
    }
  };

  const handleDeleteTask = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    const nextTasks = taskService.deleteTask(tasks, taskId);
    setTasks(nextTasks);
    setModalOpen(false);
    setSelectedTaskId(null);
    if (target) {
      toast.success(`Đã xóa công việc "${target.title}"`);
    }
  };

  const handleResetSampleData = () => {
    const fresh = taskService.resetSampleData();
    setTasks(fresh);
    setFilters(DEFAULT_FILTERS);
    toast.success('Đã khôi phục dữ liệu mẫu ban đầu');
  };

  const handleLeaveTeam = (memberId: MemberId, handling: LeaveTaskHandling) => {
    const leftMember = teamMemberService.leaveTeam(memberId);
    const remainingActive = teamMemberService.getActiveMembers();
    let actorForHistory = activeActorId;

    if (activeActorId === memberId && remainingActive.length > 0) {
      actorForHistory = remainingActive[0].id;
      setActiveActorId(actorForHistory);
      taskService.saveActiveActor(actorForHistory);
    }

    const { tasks: updatedTasks, affectedCount } = taskService.reassignMemberOpenTasks(
      tasks,
      memberId,
      handling.mode === 'reassign' ? handling.targetMemberId : null,
      actorForHistory,
    );
    setTasks(updatedTasks);

    if (filters.assigneeId === memberId) {
      setFilters((prev) => ({ ...prev, assigneeId: 'all' }));
    }

    if (affectedCount > 0) {
      if (handling.mode === 'reassign') {
        const targetName =
          teamMemberService.findMember(handling.targetMemberId)?.name ?? 'thành viên khác';
        toast.success(
          `${leftMember.name} đã ngừng tham gia team · Đã chuyển ${affectedCount} việc đang mở cho ${targetName}`,
        );
      } else {
        toast.success(
          `${leftMember.name} đã ngừng tham gia team · ${affectedCount} việc đang mở chuyển về chưa phân công`,
        );
      }
    } else {
      toast.success(`${leftMember.name} đã ngừng tham gia team`);
    }
  };

  const handleRestoreMember = (memberId: MemberId) => {
    const restored = teamMemberService.restoreMember(memberId);
    toast.success(`Đã khôi phục ${restored.fullName} tham gia lại team`);
  };

  const handleQuickFilterFromOverview = (
    key: 'todo' | 'in_progress' | 'waiting' | 'done' | 'overdue',
  ) => {
    if (key === 'overdue') {
      setFilters((prev) => ({
        ...prev,
        status: 'all',
        onlyDueToday: false,
        onlyOverdue: !prev.onlyOverdue,
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        onlyOverdue: false,
        onlyDueToday: false,
        status: prev.status === key ? 'all' : key,
      }));
    }
  };

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        activeActorId={activeActorId}
        onChangeActor={handleChangeActor}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        overdueCount={overviewMetrics.overdueOnly}
        unassignedCount={unassignedCount}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebarCollapse}
      />

      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
        <HeaderBar
          activeView={activeView}
          searchQuery={filters.search}
          onSearchChange={(search) => setFilters((prev) => ({ ...prev, search }))}
          selectedAssignee={filters.assigneeId}
          onToggleMemberFilter={handleToggleMemberFilter}
          onOpenCreateModal={() => handleOpenCreateModal('todo')}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <div className="flex-1 min-h-0 overflow-y-auto">
          <main className="p-4 sm:p-6 space-y-5 max-w-[1600px] w-full mx-auto">
          {!isLoaded ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-pulse">
              {[1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className="h-64 rounded-2xl border border-slate-200 bg-white/80"
                />
              ))}
            </div>
          ) : (
            <>
              {activeView === 'dashboard' && (
                <DashboardView
                  tasks={tasks}
                  memberFilter={filters.assigneeId}
                  onChangeMemberFilter={(nextMember) =>
                    setFilters((prev) => ({ ...prev, assigneeId: nextMember }))
                  }
                  loadError={loadError}
                  onRetryLoad={reloadWorkspaceData}
                  onOpenCreateModal={() => handleOpenCreateModal('todo')}
                  onNavigateToBoard={(filterPatch) => {
                    setFilters({ ...DEFAULT_FILTERS, ...filterPatch });
                    setActiveView('board');
                  }}
                  onSelectTask={handleSelectTask}
                />
              )}

              {activeView === 'board' && (
                <KanbanBoard
                  tasks={filteredTasks}
                  hasActiveFilter={hasActiveFilter}
                  onSelectTask={handleSelectTask}
                  onMoveStatus={handleMoveStatus}
                  onCreateInStatus={(status) => handleOpenCreateModal(status)}
                  onClearFilters={() => setFilters(DEFAULT_FILTERS)}
                />
              )}

              {activeView === 'daily_report' && (
                <DailyReportView
                  tasks={tasks}
                  selectedAssignee={filters.assigneeId}
                  onSelectTask={handleSelectTask}
                />
              )}

              {activeView === 'team_activity' && (
                <TeamActivityView
                  tasks={tasks}
                  selectedAssignee={filters.assigneeId}
                  onClearMemberFilter={() =>
                    setFilters((prev) => ({ ...prev, assigneeId: 'all' }))
                  }
                  isLoading={!isLoaded}
                  loadError={loadError}
                  onRetryLoad={reloadWorkspaceData}
                  onSelectTask={handleSelectTask}
                  onCreateTaskForDate={(dateKey) =>
                    handleOpenCreateModal('todo', dateKey)
                  }
                />
              )}

              {activeView === 'members' && (
                <MembersView
                  tasks={tasks}
                  selectedAssignee={filters.assigneeId}
                  onClearMemberFilter={() =>
                    setFilters((prev) => ({ ...prev, assigneeId: 'all' }))
                  }
                  onAddMember={(input) => {
                    const member = teamMemberService.addMember(input);
                    toast.success(`Đã thêm ${member.name} vào team`);
                    return member;
                  }}
                  onLeaveTeam={handleLeaveTeam}
                  onRestoreMember={handleRestoreMember}
                  onFilterMemberOnBoard={(memberId) => {
                    setFilters({ ...DEFAULT_FILTERS, assigneeId: memberId });
                    setActiveView('board');
                  }}
                />
              )}
            </>
          )}
        </main>
        </div>
      </div>

      <TaskFormModal
        isOpen={modalOpen}
        mode={modalMode}
        initialStatus={modalDefaultStatus}
        initialDueDate={modalDefaultDueDate}
        task={selectedTask}
        activeActorId={activeActorId}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreateTask}
        onUpdate={handleUpdateTask}
        onAddComment={handleAddComment}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}
