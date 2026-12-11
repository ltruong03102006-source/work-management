'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Clock3,
  History,
  MessageSquare,
  Paperclip,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import {
  PRIORITY_META,
  STATUS_COLUMNS,
  TASK_CATEGORIES,
  TEAM_NAME,
} from '@/data/teamData';
import { useTeamMembers } from '@/services/teamMemberService';
import { MemberAvatar } from '@/components/MemberAvatar';
import { formatDateTimeVi, getLocalDateString } from '@/lib/dateUtils';
import { cn } from '@/lib/utils';
import type {
  CreateTaskInput,
  MemberId,
  Task,
  TaskPriority,
  TaskStatus,
  UpdateTaskInput,
} from '@/types/task';

interface TaskFormModalProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  initialStatus?: TaskStatus;
  initialDueDate?: string | null;
  task: Task | null;
  activeActorId: MemberId;
  onClose: () => void;
  onCreate: (input: CreateTaskInput) => void;
  onUpdate: (taskId: string, patch: UpdateTaskInput) => void;
  onAddComment: (taskId: string, content: string) => void;
  onDelete: (taskId: string) => void;
}

export function TaskFormModal({
  isOpen,
  mode,
  initialStatus = 'todo',
  initialDueDate,
  task,
  activeActorId,
  onClose,
  onCreate,
  onUpdate,
  onAddComment,
  onDelete,
}: TaskFormModalProps) {
  const members = useTeamMembers();
  const activeMembers = members.filter((member) => member.isActive);
  const [title, setTitle] = useState('');
  const [assigneeIds, setAssigneeIds] = useState<MemberId[]>([]);
  const assigneeIdsRef = useRef<MemberId[]>([]);
  const [status, setStatus] = useState<TaskStatus>('todo');
  const statusRef = useRef<TaskStatus>('todo');
  const [autoSwitchedNotice, setAutoSwitchedNotice] = useState(false);
  const autoSwitchedRef = useRef(false);
  const [startDate, setStartDate] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('normal');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [waitingNote, setWaitingNote] = useState('');
  const [commentText, setCommentText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const historicalLeftAssignees =
    mode === 'edit' && task
      ? members.filter(
          (member) => !member.isActive && assigneeIds.includes(member.id),
        )
      : [];

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    setConfirmDelete(false);
    setCommentText('');
    setAutoSwitchedNotice(false);
    autoSwitchedRef.current = false;

    if (mode === 'edit' && task) {
      setTitle(task.title);
      setAssigneeIds(task.assigneeIds);
      assigneeIdsRef.current = task.assigneeIds;
      setStatus(task.status);
      statusRef.current = task.status;
      setStartDate(task.startDate ?? '');
      setDueDate(task.dueDate ?? '');
      setPriority(task.priority);
      setCategory(task.category ?? '');
      setDescription(task.description ?? '');
      setWaitingNote(task.waitingNote ?? '');
    } else {
      setTitle('');
      setAssigneeIds([]);
      assigneeIdsRef.current = [];
      setStatus(initialStatus);
      statusRef.current = initialStatus;
      setStartDate('');
      setDueDate(
        initialDueDate !== undefined ? (initialDueDate ?? '') : getLocalDateString(1),
      );
      setPriority('normal');
      setCategory('');
      setDescription('');
      setWaitingNote('');
    }
  }, [isOpen, mode, task, initialStatus, initialDueDate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleToggleAssignee = (memberId: MemberId) => {
    const current = assigneeIdsRef.current;
    const exists = current.includes(memberId);
    const next = exists
      ? current.filter((id) => id !== memberId)
      : [...current, memberId];
    assigneeIdsRef.current = next;
    setAssigneeIds(next);

    if (!exists && next.length > 0 && statusRef.current === 'todo') {
      statusRef.current = 'in_progress';
      setStatus('in_progress');
      autoSwitchedRef.current = true;
      setAutoSwitchedNotice(true);
      if (errorMsg) setErrorMsg('');
    } else if (
      next.length === 0 &&
      autoSwitchedRef.current &&
      statusRef.current === 'in_progress'
    ) {
      statusRef.current = 'todo';
      setStatus('todo');
      autoSwitchedRef.current = false;
      setAutoSwitchedNotice(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Vui lòng nhập tên công việc.');
      return;
    }
    if (status === 'waiting' && !waitingNote.trim()) {
      setErrorMsg('Khi trạng thái là "Đang chờ", vui lòng ghi ngắn gọn lý do hoặc người đang chờ.');
      return;
    }

    if (mode === 'create') {
      onCreate({
        title: title.trim(),
        assigneeIds,
        status,
        startDate: startDate || null,
        dueDate: dueDate || null,
        priority,
        category: category || undefined,
        description: description.trim(),
        waitingNote: status === 'waiting' ? waitingNote.trim() : undefined,
      });
    } else if (task) {
      onUpdate(task.id, {
        title: title.trim(),
        assigneeIds,
        status,
        startDate: startDate || null,
        dueDate: dueDate || null,
        priority,
        category: category || undefined,
        description: description.trim(),
        waitingNote: status === 'waiting' ? waitingNote.trim() : undefined,
      });
    }
  };

  const handleSendComment = () => {
    if (!task || !commentText.trim()) return;
    onAddComment(task.id, commentText);
    setCommentText('');
  };

  const memberName = (id: MemberId) => members.find((member) => member.id === id)?.name ?? 'Thành viên';
  const actorName = memberName(activeActorId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-full flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-5 py-4">
          <div>
            <h2 id="task-modal-title" className="text-lg font-bold text-slate-900">
              {mode === 'create' ? 'Tạo công việc mới' : 'Chi tiết & Chỉnh sửa công việc'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Đang lưu thao tác dưới tên <strong className="text-indigo-700">{actorName}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
            aria-label="Đóng biểu mẫu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto">
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </div>
          )}

          {/* Task title */}
          <div>
            <label htmlFor="task-title" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tên công việc <span className="text-rose-600">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              autoFocus
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Ví dụ: Gửi báo giá gói tháng 12 cho khách hàng..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Multi-assignee selector */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-semibold text-slate-700">
                Người phụ trách{' '}
                <span className="font-normal text-slate-400">
                  (có thể chọn nhiều người)
                </span>
              </span>
              {assigneeIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    assigneeIdsRef.current = [];
                    setAssigneeIds([]);
                    if (autoSwitchedRef.current && statusRef.current === 'in_progress') {
                      statusRef.current = 'todo';
                      setStatus('todo');
                    }
                    autoSwitchedRef.current = false;
                    setAutoSwitchedNotice(false);
                  }}
                  className="text-[11px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Bỏ phân công
                </button>
              )}
            </div>

            <div
              id="task-assignees"
              role="group"
              aria-label="Chọn người phụ trách"
              className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-2.5"
            >
              {activeMembers.map((m) => {
                const selected = assigneeIds.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleToggleAssignee(m.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all cursor-pointer',
                      selected
                        ? 'border-indigo-400 bg-indigo-50 text-indigo-800 shadow-2xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300',
                    )}
                  >
                    <MemberAvatar memberId={m.id} size="xs" />
                    <span>{m.name}</span>
                    {selected && <Check className="h-3.5 w-3.5 text-indigo-600" />}
                  </button>
                );
              })}

              {historicalLeftAssignees.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed
                  onClick={() => handleToggleAssignee(m.id)}
                  title="Thành viên đã rời team (bấm để gỡ)"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 cursor-pointer"
                >
                  <MemberAvatar memberId={m.id} size="xs" />
                  <span>{m.name} (đã rời)</span>
                  <X className="h-3 w-3 text-slate-500" />
                </button>
              ))}
            </div>

            <p className="mt-1 text-[11px] text-slate-500">
              {assigneeIds.length === 0
                ? 'Chưa phân công — để trống nếu chưa giao cho ai.'
                : `Đã phân công cho ${assigneeIds.map((id) => memberName(id)).join(', ')}.`}
            </p>
          </div>

          {/* Grid: Status, Start Date, Due Date, Priority */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="task-status" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Trạng thái
              </label>
              <select
                id="task-status"
                value={status}
                onChange={(e) => {
                  const nextStatus = e.target.value as TaskStatus;
                  statusRef.current = nextStatus;
                  setStatus(nextStatus);
                  autoSwitchedRef.current = false;
                  setAutoSwitchedNotice(false);
                  if (errorMsg) setErrorMsg('');
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              >
                {STATUS_COLUMNS.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.label}
                  </option>
                ))}
              </select>
              {autoSwitchedNotice && status === 'in_progress' && (
                <p className="mt-1 text-[11px] font-medium text-blue-700">
                  Tự động chuyển sang Đang làm khi có người phụ trách.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="task-priority" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Mức ưu tiên
              </label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              >
                {(Object.keys(PRIORITY_META) as TaskPriority[]).map((key) => (
                  <option key={key} value={key}>
                    {PRIORITY_META[key].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="task-start" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Ngày bắt đầu <span className="font-normal text-slate-400">(tùy chọn)</span>
              </label>
              <input
                id="task-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <div className="mt-1.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setStartDate(getLocalDateString(0))}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-200 cursor-pointer"
                >
                  Hôm nay
                </button>
                {startDate && (
                  <button
                    type="button"
                    onClick={() => setStartDate('')}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 hover:bg-slate-200 cursor-pointer"
                  >
                    Xóa
                  </button>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="task-due" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Hạn hoàn thành
              </label>
              <input
                id="task-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <div className="mt-1.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setDueDate(getLocalDateString(0))}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-200 cursor-pointer"
                >
                  Hôm nay
                </button>
                <button
                  type="button"
                  onClick={() => setDueDate(getLocalDateString(1))}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-200 cursor-pointer"
                >
                  Ngày mai
                </button>
                {dueDate && (
                  <button
                    type="button"
                    onClick={() => setDueDate('')}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 hover:bg-slate-200 cursor-pointer"
                  >
                    Bỏ hạn
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category tag */}
          <div>
            <label htmlFor="task-category" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Nhãn loại công việc (tùy chọn)
            </label>
            <select
              id="task-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">Không gắn nhãn</option>
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Waiting note: shown only when status === 'waiting' */}
          {status === 'waiting' && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
              <label
                htmlFor="task-waiting-note"
                className="flex items-center gap-1.5 text-xs font-semibold text-amber-900 mb-1.5"
              >
                <Clock3 className="h-4 w-4 text-amber-600" />
                Ghi chú chờ xử lý <span className="text-rose-600">*</span>
              </label>
              <input
                id="task-waiting-note"
                type="text"
                value={waitingNote}
                onChange={(e) => {
                  setWaitingNote(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Ví dụ: Chờ chị Hương (Kế toán) duyệt chi phí..."
                className="w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-100"
              />
            </div>
          )}

          {/* Description */}
          <div>
            <label htmlFor="task-desc" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Mô tả ngắn
            </label>
            <textarea
              id="task-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ghi chú ngắn gọn đầu việc cần làm, đầu mối liên hệ hoặc kết quả mong đợi..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Action footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            {mode === 'edit' && task ? (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    Xác nhận xóa
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Thôi
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa việc
                </button>
              )
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 shadow-xs cursor-pointer"
              >
                {mode === 'create' ? 'Tạo công việc' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </form>

        {/* Metadata + Attachments + Comments + History in Edit mode */}
        {mode === 'edit' && task && (
          <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 space-y-5">
            {/* Creator, team & timestamps */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500 rounded-xl bg-white border border-slate-200/70 px-3 py-2">
              <span>
                Team: <strong className="text-slate-700">{TEAM_NAME}</strong>
              </span>
              <span>
                Người tạo:{' '}
                <strong className="text-slate-700">
                  {memberName(task.createdById)}
                </strong>
              </span>
              <span className="tabular-nums">
                Tạo lúc: <strong className="text-slate-700">{formatDateTimeVi(task.createdAt)}</strong>
              </span>
              {task.completedAt && (
                <span className="tabular-nums text-emerald-700">
                  Hoàn thành: <strong>{formatDateTimeVi(task.completedAt)}</strong>
                </span>
              )}
            </div>

            {/* Attachments */}
            {task.attachments.length > 0 && (
              <div>
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  <Paperclip className="h-3.5 w-3.5" />
                  Tệp đính kèm ({task.attachments.length})
                </h3>
                <ul className="space-y-1.5">
                  {task.attachments.map((file) => (
                    <li
                      key={file.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-white border border-slate-200/80 px-3 py-2 text-xs"
                    >
                      <span className="font-medium text-slate-800 truncate">
                        {file.name}
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0 tabular-nums">
                        {file.sizeLabel} · {memberName(file.uploadedById)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Comments */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                <MessageSquare className="h-3.5 w-3.5" />
                Trao đổi ngắn ({task.comments.length})
              </h3>
              {task.comments.length > 0 && (
                <div className="space-y-2 mb-3">
                  {task.comments.map((cmt) => (
                    <div
                      key={cmt.id}
                      className="rounded-xl border border-slate-200/80 bg-white p-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <MemberAvatar memberId={cmt.authorId} size="xs" showName />
                        <span className="text-[11px] text-slate-400 tabular-nums">
                          {formatDateTimeVi(cmt.createdAt)}
                        </span>
                      </div>
                      <p className="text-slate-700 pl-7">{cmt.content}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSendComment();
                    }
                  }}
                  placeholder={`Viết ghi chú trao đổi với tư cách ${actorName}...`}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSendComment}
                  disabled={!commentText.trim()}
                  className="inline-flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-2 text-xs font-medium text-white hover:bg-slate-900 disabled:opacity-40 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Gửi
                </button>
              </div>
            </div>

            {/* Update History */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                <History className="h-3.5 w-3.5" />
                Lịch sử cập nhật ({task.history.length})
              </h3>
              <ul className="space-y-1.5">
                {task.history.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-lg bg-white border border-slate-200/70 px-3 py-2 text-xs space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-slate-700">
                        <strong className="text-slate-900">{entry.actorName}</strong>:{' '}
                        {entry.action}
                      </span>
                      <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                        {formatDateTimeVi(entry.timestamp)}
                      </span>
                    </div>
                    {entry.changes && entry.changes.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {entry.changes.map((chg, idx) => (
                          <span
                            key={`${entry.id}-${chg.field}-${idx}`}
                            className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
                          >
                            <strong className="text-slate-700">{chg.fieldLabel}:</strong>{' '}
                            <span className="line-through text-slate-400">
                              {chg.oldValue || 'Trống'}
                            </span>
                            <span>→</span>
                            <span className="font-medium text-slate-800">
                              {chg.newValue || 'Trống'}
                            </span>
                          </span>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
