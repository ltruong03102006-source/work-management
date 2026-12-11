import { createInitialMockTasks } from '@/data/mockTasks';
import {
  DEFAULT_TEAM_ID,
  PRIORITY_META,
  STATUS_LABELS,
} from '@/data/teamData';
import { teamMemberService } from '@/services/teamMemberService';
import { formatDateVi, getHoChiMinhTodayString } from '@/lib/dateUtils';
import type {
  CreateTaskInput,
  MemberId,
  Task,
  TaskAttachment,
  TaskComment,
  TaskFieldChange,
  TaskHistoryEntry,
  TaskStatus,
  UpdateTaskInput,
} from '@/types/task';

const STORAGE_KEY = 'redai_team_tasks_v1';
const ACTOR_STORAGE_KEY = 'redai_team_active_actor_v1';

function uniqueMemberIds(ids: MemberId[]): MemberId[] {
  return Array.from(new Set(ids));
}

function formatAssigneeNames(ids: MemberId[]): string {
  if (ids.length === 0) return 'Chưa phân công';
  return ids
    .map((id) => teamMemberService.findMember(id)?.name ?? 'Thành viên')
    .join(', ');
}

function haveSameAssignees(a: MemberId[], b: MemberId[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((val, idx) => val === sortedB[idx]);
}

/**
 * Safely upgrades persisted tasks from earlier localStorage versions
 * (including migrating legacy single `assigneeId` to `assigneeIds[]`)
 * without discarding user edits.
 */
function normalizeTaskRecord(
  rawTask: Partial<Task> & { assigneeId?: MemberId | null },
): Task {
  const teamId = rawTask.teamId || DEFAULT_TEAM_ID;
  const createdById: MemberId = teamMemberService.isMember(rawTask.createdById, teamId)
    ? (rawTask.createdById as MemberId)
    : 'an';

  const rawAssigneeList = Array.isArray(rawTask.assigneeIds)
    ? rawTask.assigneeIds
    : rawTask.assigneeId
      ? [rawTask.assigneeId]
      : [];
  const assigneeIds = uniqueMemberIds(
    rawAssigneeList.filter((id) => teamMemberService.isMember(id, teamId)),
  );

  const attachments: TaskAttachment[] = Array.isArray(rawTask.attachments)
    ? rawTask.attachments
    : [];

  return {
    id: rawTask.id || `task-${Date.now()}`,
    teamId,
    title: rawTask.title || 'Công việc chưa đặt tên',
    description: rawTask.description || '',
    status: rawTask.status || 'todo',
    priority: rawTask.priority || 'normal',
    createdById,
    assigneeIds,
    startDate: rawTask.startDate ?? null,
    dueDate: rawTask.dueDate ?? null,
    category: rawTask.category,
    waitingNote: rawTask.waitingNote,
    attachments,
    attachmentsCount:
      typeof rawTask.attachmentsCount === 'number'
        ? Math.max(rawTask.attachmentsCount, attachments.length)
        : attachments.length,
    comments: Array.isArray(rawTask.comments) ? rawTask.comments : [],
    history: Array.isArray(rawTask.history) ? rawTask.history : [],
    createdAt: rawTask.createdAt || new Date().toISOString(),
    updatedAt: rawTask.updatedAt || new Date().toISOString(),
    completedAt: rawTask.completedAt ?? null,
    completedById: rawTask.completedById ?? null,
  };
}

/**
 * Local data repository for tasks.
 * Currently backed by localStorage + mock data; replace the persistence
 * methods here when connecting to a real RedAI Dynamic Table or REST API.
 */
export const taskService = {
  loadTasks(): Task[] {
    if (typeof window === 'undefined') {
      return createInitialMockTasks();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createInitialMockTasks();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const seed = createInitialMockTasks();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      return parsed.map((item) => normalizeTaskRecord(item as Partial<Task>));
    } catch {
      return createInitialMockTasks();
    }
  },

  saveTasks(tasks: Task[]): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  },

  loadActiveActor(): MemberId {
    const activeMembers = teamMemberService.getActiveMembers();
    const fallbackId = activeMembers[0]?.id ?? 'an';
    if (typeof window === 'undefined') return fallbackId;
    const saved = window.localStorage.getItem(ACTOR_STORAGE_KEY);
    if (saved && teamMemberService.isActiveMember(saved)) {
      return saved;
    }
    return fallbackId;
  },

  saveActiveActor(actorId: MemberId): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(ACTOR_STORAGE_KEY, actorId);
  },

  resetSampleData(): Task[] {
    const fresh = createInitialMockTasks();
    this.saveTasks(fresh);
    return fresh;
  },

  createTask(
    tasks: Task[],
    input: CreateTaskInput,
    actorId: MemberId,
  ): { tasks: Task[]; created: Task } {
    const teamId = input.teamId || DEFAULT_TEAM_ID;
    if (!teamMemberService.isActiveMember(actorId, teamId)) {
      throw new Error('Người tạo không phải thành viên đang hoạt động trong team.');
    }

    const nextAssigneeIds = uniqueMemberIds(input.assigneeIds);
    for (const memberId of nextAssigneeIds) {
      if (!teamMemberService.isActiveMember(memberId, teamId)) {
        throw new Error('Chỉ có thể giao việc cho thành viên đang hoạt động trong team.');
      }
    }

    // Automatically move from 'todo' to 'in_progress' when assigned to at least 1 person
    const effectiveStatus: TaskStatus =
      nextAssigneeIds.length > 0 && input.status === 'todo'
        ? 'in_progress'
        : input.status;

    const now = new Date().toISOString();
    const actor = teamMemberService.findMember(actorId);
    if (!actor) throw new Error('Không tìm thấy thành viên đang thao tác.');
    const assigneeText =
      nextAssigneeIds.length > 0
        ? `giao cho ${formatAssigneeNames(nextAssigneeIds)}`
        : 'chưa phân công';

    const historyEntry: TaskHistoryEntry = {
      id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      actorId,
      actorName: actor.name,
      action: `Tạo công việc (${STATUS_LABELS[effectiveStatus]}, ${assigneeText})`,
      ...(effectiveStatus === 'done'
        ? {
            changes: [
              {
                field: 'status' as const,
                fieldLabel: 'Trạng thái',
                oldValue: null,
                newValue: STATUS_LABELS.done,
              },
            ],
          }
        : {}),
      timestamp: now,
    };

    const effectiveStartDate =
      input.startDate !== undefined
        ? input.startDate || null
        : effectiveStatus === 'in_progress'
          ? getHoChiMinhTodayString()
          : null;

    const created: Task = {
      id: `task-${Date.now()}`,
      teamId,
      title: input.title.trim(),
      description: (input.description ?? '').trim(),
      status: effectiveStatus,
      priority: input.priority,
      createdById: actorId,
      assigneeIds: nextAssigneeIds,
      startDate: effectiveStartDate,
      dueDate: input.dueDate || null,
      category: input.category?.trim() || undefined,
      waitingNote:
        effectiveStatus === 'waiting' ? (input.waitingNote ?? '').trim() : undefined,
      attachments: [],
      attachmentsCount: 0,
      comments: [],
      history: [historyEntry],
      createdAt: now,
      updatedAt: now,
      completedAt: effectiveStatus === 'done' ? now : null,
      completedById: effectiveStatus === 'done' ? actorId : null,
    };

    const nextTasks = [created, ...tasks];
    this.saveTasks(nextTasks);
    return { tasks: nextTasks, created };
  },

  updateTask(
    tasks: Task[],
    taskId: string,
    patch: UpdateTaskInput,
    actorId: MemberId,
  ): { tasks: Task[]; updated: Task | null } {
    const existing = tasks.find((t) => t.id === taskId);
    if (!existing) return { tasks, updated: null };

    if (!teamMemberService.isActiveMember(actorId, existing.teamId)) {
      throw new Error('Người chỉnh sửa không phải thành viên đang hoạt động trong team.');
    }

    const nextAssigneeIds =
      patch.assigneeIds !== undefined
        ? uniqueMemberIds(patch.assigneeIds)
        : existing.assigneeIds;

    if (patch.assigneeIds !== undefined) {
      for (const memberId of nextAssigneeIds) {
        const wasAlreadyAssigned = existing.assigneeIds.includes(memberId);
        if (!wasAlreadyAssigned && !teamMemberService.isActiveMember(memberId, existing.teamId)) {
          throw new Error('Chỉ có thể giao việc cho thành viên đang hoạt động trong team.');
        }
      }
    }

    // Auto-transition unassigned/todo task to 'in_progress' when newly assigned
    const requestedStatus = patch.status ?? existing.status;
    const effectiveStatus: TaskStatus =
      existing.assigneeIds.length === 0 &&
      nextAssigneeIds.length > 0 &&
      requestedStatus === 'todo'
        ? 'in_progress'
        : requestedStatus;

    const now = new Date().toISOString();
    const actor = teamMemberService.findMember(actorId);
    if (!actor) throw new Error('Không tìm thấy thành viên đang thao tác.');
    const summaryParts: string[] = [];
    const fieldChanges: TaskFieldChange[] = [];

    if (patch.title !== undefined && patch.title.trim() !== existing.title) {
      const nextTitle = patch.title.trim();
      summaryParts.push(`đổi tên thành "${nextTitle}"`);
      fieldChanges.push({
        field: 'title',
        fieldLabel: 'Tên công việc',
        oldValue: existing.title,
        newValue: nextTitle,
      });
    }
    if (effectiveStatus !== existing.status) {
      summaryParts.push(
        `chuyển trạng thái từ ${STATUS_LABELS[existing.status]} sang ${STATUS_LABELS[effectiveStatus]}`,
      );
      fieldChanges.push({
        field: 'status',
        fieldLabel: 'Trạng thái',
        oldValue: STATUS_LABELS[existing.status],
        newValue: STATUS_LABELS[effectiveStatus],
      });
    }
    if (
      patch.assigneeIds !== undefined &&
      !haveSameAssignees(nextAssigneeIds, existing.assigneeIds)
    ) {
      const oldNames = formatAssigneeNames(existing.assigneeIds);
      const nextNames = formatAssigneeNames(nextAssigneeIds);
      summaryParts.push(`đổi người phụ trách thành ${nextNames}`);
      fieldChanges.push({
        field: 'assigneeIds',
        fieldLabel: 'Người phụ trách',
        oldValue: oldNames,
        newValue: nextNames,
      });
    }
    if (patch.priority !== undefined && patch.priority !== existing.priority) {
      summaryParts.push(`đổi ưu tiên sang ${PRIORITY_META[patch.priority].label}`);
      fieldChanges.push({
        field: 'priority',
        fieldLabel: 'Mức ưu tiên',
        oldValue: PRIORITY_META[existing.priority].label,
        newValue: PRIORITY_META[patch.priority].label,
      });
    }
    if (patch.dueDate !== undefined && (patch.dueDate || null) !== existing.dueDate) {
      summaryParts.push(`đổi hạn thành ${formatDateVi(patch.dueDate)}`);
      fieldChanges.push({
        field: 'dueDate',
        fieldLabel: 'Hạn hoàn thành',
        oldValue: existing.dueDate ? formatDateVi(existing.dueDate) : null,
        newValue: patch.dueDate ? formatDateVi(patch.dueDate) : null,
      });
    }
    if (
      patch.waitingNote !== undefined &&
      (patch.waitingNote || '').trim() !== (existing.waitingNote || '')
    ) {
      const nextNote = (patch.waitingNote || '').trim();
      summaryParts.push('cập nhật ghi chú chờ xử lý');
      fieldChanges.push({
        field: 'waitingNote',
        fieldLabel: 'Ghi chú chờ',
        oldValue: existing.waitingNote || null,
        newValue: nextNote || null,
      });
    }
    if (
      patch.description !== undefined &&
      patch.description.trim() !== existing.description
    ) {
      summaryParts.push('cập nhật mô tả');
      fieldChanges.push({
        field: 'description',
        fieldLabel: 'Mô tả',
        oldValue: existing.description || null,
        newValue: patch.description.trim() || null,
      });
    }
    if (
      patch.category !== undefined &&
      (patch.category || undefined) !== existing.category
    ) {
      summaryParts.push(`đổi nhãn thành ${patch.category || 'Không có'}`);
      fieldChanges.push({
        field: 'category',
        fieldLabel: 'Nhãn loại',
        oldValue: existing.category || null,
        newValue: patch.category || null,
      });
    }

    let nextStartDate =
      patch.startDate !== undefined
        ? patch.startDate || null
        : existing.startDate ?? null;
    if (
      patch.startDate === undefined &&
      !nextStartDate &&
      effectiveStatus === 'in_progress' &&
      existing.status !== 'in_progress'
    ) {
      nextStartDate = getHoChiMinhTodayString();
    }

    let nextCompletedAt = existing.completedAt ?? null;
    let nextCompletedById = existing.completedById ?? null;
    if (effectiveStatus === 'done' && existing.status !== 'done') {
      nextCompletedAt = now;
      nextCompletedById = actorId;
    } else if (effectiveStatus !== 'done' && existing.status === 'done') {
      nextCompletedAt = null;
      nextCompletedById = null;
    }

    const historyEntry: TaskHistoryEntry | null =
      fieldChanges.length > 0
        ? {
            id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            actorId,
            actorName: actor.name,
            action: capitalizeFirst(summaryParts.join(', ')),
            changes: fieldChanges,
            timestamp: now,
          }
        : null;

    const updated: Task = {
      ...existing,
      ...patch,
      status: effectiveStatus,
      assigneeIds: nextAssigneeIds,
      title: patch.title !== undefined ? patch.title.trim() : existing.title,
      description:
        patch.description !== undefined ? patch.description.trim() : existing.description,
      startDate: nextStartDate,
      dueDate: patch.dueDate !== undefined ? patch.dueDate || null : existing.dueDate,
      category:
        patch.category !== undefined ? patch.category.trim() || undefined : existing.category,
      waitingNote:
        effectiveStatus === 'waiting'
          ? (patch.waitingNote !== undefined
              ? patch.waitingNote
              : existing.waitingNote || ''
            ).trim()
          : undefined,
      updatedAt: now,
      completedAt: nextCompletedAt,
      completedById: nextCompletedById,
      history: historyEntry ? [historyEntry, ...existing.history] : existing.history,
    };

    const nextTasks = tasks.map((t) => (t.id === taskId ? updated : t));
    this.saveTasks(nextTasks);
    return { tasks: nextTasks, updated };
  },

  moveTaskStatus(
    tasks: Task[],
    taskId: string,
    targetStatus: TaskStatus,
    actorId: MemberId,
    waitingNote?: string,
  ): { tasks: Task[]; updated: Task | null } {
    return this.updateTask(
      tasks,
      taskId,
      {
        status: targetStatus,
        ...(targetStatus === 'waiting' && waitingNote !== undefined
          ? { waitingNote }
          : {}),
      },
      actorId,
    );
  },

  addComment(
    tasks: Task[],
    taskId: string,
    content: string,
    actorId: MemberId,
  ): { tasks: Task[]; updated: Task | null } {
    const trimmed = content.trim();
    if (!trimmed) return { tasks, updated: null };

    const existing = tasks.find((t) => t.id === taskId);
    if (!existing) return { tasks, updated: null };

    if (!teamMemberService.isActiveMember(actorId, existing.teamId)) {
      throw new Error('Người bình luận không phải thành viên đang hoạt động trong team.');
    }

    const now = new Date().toISOString();
    const actor = teamMemberService.findMember(actorId);
    if (!actor) throw new Error('Không tìm thấy thành viên đang thao tác.');

    const newComment: TaskComment = {
      id: `cmt-${Date.now()}`,
      authorId: actorId,
      authorName: actor.name,
      content: trimmed,
      createdAt: now,
    };

    const historyEntry: TaskHistoryEntry = {
      id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      actorId,
      actorName: actor.name,
      action: 'Thêm bình luận mới',
      timestamp: now,
    };

    const updated: Task = {
      ...existing,
      comments: [...existing.comments, newComment],
      history: [historyEntry, ...existing.history],
      updatedAt: now,
    };

    const nextTasks = tasks.map((t) => (t.id === taskId ? updated : t));
    this.saveTasks(nextTasks);
    return { tasks: nextTasks, updated };
  },

  reassignMemberOpenTasks(
    tasks: Task[],
    leavingMemberId: MemberId,
    targetAssigneeId: MemberId | null,
    actorId: MemberId,
  ): { tasks: Task[]; affectedCount: number } {
    const leavingMember = teamMemberService.findMember(leavingMemberId);
    const leavingName = leavingMember?.name ?? 'Thành viên';
    const nextAssignee = targetAssigneeId
      ? teamMemberService.findMember(targetAssigneeId)
      : null;

    if (targetAssigneeId && (!nextAssignee || !nextAssignee.isActive)) {
      throw new Error('Thành viên nhận bàn giao phải đang hoạt động trong team.');
    }

    const actor = teamMemberService.findMember(actorId);
    const actorName = actor?.name ?? 'Hệ thống';
    const now = new Date().toISOString();
    let affectedCount = 0;

    const nextTasks = tasks.map((task) => {
      if (!task.assigneeIds.includes(leavingMemberId) || task.status === 'done') {
        return task;
      }
      affectedCount += 1;

      const oldNames = formatAssigneeNames(task.assigneeIds);
      const remaining = task.assigneeIds.filter((id) => id !== leavingMemberId);
      const nextAssigneeIds = targetAssigneeId
        ? uniqueMemberIds([...remaining, targetAssigneeId])
        : remaining;
      const newNames = formatAssigneeNames(nextAssigneeIds);

      const historyEntry: TaskHistoryEntry = {
        id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        actorId,
        actorName,
        action: nextAssignee
          ? `Bàn giao công việc từ ${leavingName} sang ${nextAssignee.name} khi ${leavingName} rời team`
          : `Gỡ ${leavingName} khỏi công việc khi rời team`,
        changes: [
          {
            field: 'assigneeIds',
            fieldLabel: 'Người phụ trách',
            oldValue: oldNames,
            newValue: newNames,
          },
        ],
        timestamp: now,
      };
      return {
        ...task,
        assigneeIds: nextAssigneeIds,
        updatedAt: now,
        history: [historyEntry, ...task.history],
      };
    });

    if (affectedCount > 0) {
      this.saveTasks(nextTasks);
    }
    return { tasks: nextTasks, affectedCount };
  },

  deleteTask(tasks: Task[], taskId: string): Task[] {
    const nextTasks = tasks.filter((t) => t.id !== taskId);
    this.saveTasks(nextTasks);
    return nextTasks;
  },
};

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
