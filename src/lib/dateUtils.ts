import type { Task } from '@/types/task';

export const HO_CHI_MINH_TIMEZONE = 'Asia/Ho_Chi_Minh';

const HCM_DATE_PARTS_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: HO_CHI_MINH_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const HCM_TIME_PARTS_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: HO_CHI_MINH_TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  hourCycle: 'h23',
});

const WEEKDAYS_VI = [
  'Chủ Nhật',
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy',
];

function extractDatePartsHcm(date: Date): { year: string; month: string; day: string } {
  const parts = HCM_DATE_PARTS_FORMATTER.formatToParts(date);
  const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return { year, month, day };
}

/**
 * Convert an ISO timestamp or Date to YYYY-MM-DD in Asia/Ho_Chi_Minh timezone.
 */
export function toHoChiMinhDateKey(
  input: string | Date | null | undefined,
): string | null {
  if (!input) return null;
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return null;
  const { year, month, day } = extractDatePartsHcm(date);
  return `${year}-${month}-${day}`;
}

/**
 * Return YYYY-MM-DD in Asia/Ho_Chi_Minh timezone for an offset in days from `baseDate`.
 */
export function getHoChiMinhTodayString(offsetDays = 0, baseDate = new Date()): string {
  const todayKey = toHoChiMinhDateKey(baseDate);
  if (!todayKey) return '1970-01-01';
  if (offsetDays === 0) return todayKey;
  const [y, m, d] = todayKey.split('-').map(Number);
  const shifted = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const yy = shifted.getUTCFullYear();
  const mm = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(shifted.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function getHoChiMinhCurrentYear(baseDate = new Date()): number {
  const { year } = extractDatePartsHcm(baseDate);
  return Number(year);
}

/**
 * Return YYYY-MM-DD in local time for an offset in days from `baseDate`.
 */
export function getLocalDateString(offsetDays = 0, baseDate = new Date()): string {
  const date = new Date(baseDate);
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Return ISO string for an offset in days/hours from `baseDate`.
 */
export function getRelativeIsoString(
  offsetDays = 0,
  hour = 9,
  minute = 0,
  baseDate = new Date(),
): string {
  const date = new Date(baseDate);
  date.setDate(date.getDate() + offsetDays);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

/**
 * Format YYYY-MM-DD as dd/MM/yyyy (Vietnamese format).
 */
export function formatDateVi(dateStr: string | null | undefined): string {
  if (!dateStr) return 'Chưa đặt hạn';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

/**
 * Format YYYY-MM-DD as "12 tháng 8, 2026".
 */
export function formatShortDateVi(dateKey: string): string {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateKey;
  const [year, month, day] = parts;
  return `${day} tháng ${month}, ${year}`;
}

/**
 * Format YYYY-MM-DD as "Thứ Tư, 12 tháng 8, 2026".
 */
export function formatFullDateVi(dateKey: string): string {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateKey;
  const [year, month, day] = parts;
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  const weekday = WEEKDAYS_VI[utcDate.getUTCDay()];
  return `${weekday}, ${day} tháng ${month}, ${year}`;
}

/**
 * Format ISO timestamp as HH:mm in Asia/Ho_Chi_Minh timezone.
 */
export function formatTimeHoChiMinh(isoStr: string): string {
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return '';
  const parts = HCM_TIME_PARTS_FORMATTER.formatToParts(date);
  const hh = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const mm = parts.find((p) => p.type === 'minute')?.value ?? '00';
  return `${hh}:${mm}`;
}

/**
 * Format ISO timestamp as HH:mm · dd/MM/yyyy (in Asia/Ho_Chi_Minh).
 */
export function formatDateTimeVi(isoStr: string): string {
  const dateKey = toHoChiMinhDateKey(isoStr);
  const timeStr = formatTimeHoChiMinh(isoStr);
  if (!dateKey || !timeStr) return isoStr;
  return `${timeStr} · ${formatDateVi(dateKey)}`;
}

/**
 * Format current date for header, e.g., "Thứ Ba, 08/12/2026" (in Asia/Ho_Chi_Minh).
 */
export function formatHeaderDateVi(date = new Date()): string {
  const dateKey = toHoChiMinhDateKey(date);
  if (!dateKey) return '';
  const [year, month, day] = dateKey.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  const weekday = WEEKDAYS_VI[utcDate.getUTCDay()];
  return `${weekday}, ${formatDateVi(dateKey)}`;
}

export function isDueToday(
  task: Pick<Task, 'dueDate' | 'status'>,
  todayStr = getHoChiMinhTodayString(),
): boolean {
  if (!task.dueDate || task.status === 'done') return false;
  return task.dueDate === todayStr;
}

export function isOverdue(
  task: Pick<Task, 'dueDate' | 'status'>,
  todayStr = getHoChiMinhTodayString(),
): boolean {
  if (!task.dueDate || task.status === 'done') return false;
  return task.dueDate < todayStr;
}

export function isCompletedToday(
  task: Pick<Task, 'status' | 'completedAt'>,
  todayStr = getHoChiMinhTodayString(),
): boolean {
  if (task.status !== 'done' || !task.completedAt) return false;
  const completedDateKey = toHoChiMinhDateKey(task.completedAt);
  if (!completedDateKey) return false;
  return completedDateKey === todayStr;
}
