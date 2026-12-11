'use client';

import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendarDays, Maximize2, Minimize2 } from 'lucide-react';
import { formatFullDateVi, formatShortDateVi } from '@/lib/dateUtils';
import type {
  HeatmapDayCell,
  HeatmapLevel,
  TeamActivitySummary,
} from '@/lib/teamActivityMetrics';
import { cn } from '@/lib/utils';

interface ContributionHeatmapProps {
  summary: TeamActivitySummary;
  selectedDateKey: string | null;
  selectedMemberName: string | null;
  availableYears: number[];
  selectedYear: number;
  onChangeYear: (year: number) => void;
  onSelectDay: (day: HeatmapDayCell) => void;
}

const LEVEL_SWATCH_CLASSES: Record<HeatmapLevel, string> = {
  0: 'bg-slate-100 border-slate-200/90',
  1: 'bg-emerald-200 border-emerald-300/80',
  2: 'bg-emerald-400 border-emerald-500/70',
  3: 'bg-emerald-600 border-emerald-700/60',
  4: 'bg-emerald-800 border-emerald-900/60',
};

const LEVEL_HOVER_CLASSES: Record<HeatmapLevel, string> = {
  0: 'hover:border-slate-400',
  1: 'hover:border-emerald-500',
  2: 'hover:border-emerald-700',
  3: 'hover:border-emerald-900',
  4: 'hover:border-slate-950',
};

const LEGEND_ITEMS: Array<{ level: HeatmapLevel; label: string }> = [
  { level: 0, label: '0' },
  { level: 1, label: '1' },
  { level: 2, label: '2' },
  { level: 3, label: '3' },
  { level: 4, label: '4+' },
];

const WEEKDAY_ROWS: Array<{ index: number; shortLabel: string; fullLabel: string }> = [
  { index: 0, shortLabel: 'T2', fullLabel: 'Thứ Hai' },
  { index: 1, shortLabel: '', fullLabel: 'Thứ Ba' },
  { index: 2, shortLabel: 'T4', fullLabel: 'Thứ Tư' },
  { index: 3, shortLabel: '', fullLabel: 'Thứ Năm' },
  { index: 4, shortLabel: 'T6', fullLabel: 'Thứ Sáu' },
  { index: 5, shortLabel: '', fullLabel: 'Thứ Bảy' },
  { index: 6, shortLabel: '', fullLabel: 'Chủ Nhật' },
];

interface TooltipState {
  day: HeatmapDayCell;
  x: number;
  y: number;
  placeBelow: boolean;
}

interface HeatmapGridProps {
  summary: TeamActivitySummary;
  selectedDateKey: string | null;
  selectedMemberName: string | null;
  isExpanded: boolean;
  cellPx: number;
  gapPx: number;
  onSelectDay: (day: HeatmapDayCell) => void;
  onHoverCell: (el: HTMLElement, day: HeatmapDayCell) => void;
  onScheduleHideTooltip: () => void;
  onImmediateHideTooltip: () => void;
}

const HeatmapGrid = memo(function HeatmapGrid({
  summary,
  selectedDateKey,
  selectedMemberName,
  isExpanded,
  cellPx,
  gapPx,
  onSelectDay,
  onHoverCell,
  onScheduleHideTooltip,
  onImmediateHideTooltip,
}: HeatmapGridProps) {
  const weekCount = summary.weeks.length;

  const buildCellAriaLabel = (day: HeatmapDayCell): string => {
    const dateLabel = formatShortDateVi(day.dateKey);
    if (selectedMemberName) {
      return `${dateLabel}: ${selectedMemberName} hoàn thành ${day.completedCount} công việc`;
    }
    return `${dateLabel}: ${day.completedCount} công việc hoàn thành`;
  };

  return (
    <div className="inline-block min-w-max select-none">
      {/* Month labels */}
      <div className="flex items-end mb-1.5">
        <div className={cn('shrink-0', isExpanded ? 'w-8' : 'w-7')} aria-hidden="true" />
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${weekCount}, ${cellPx}px)`,
            gap: `${gapPx}px`,
          }}
          aria-hidden="true"
        >
          {summary.monthLabels.map((m) => (
            <div
              key={m.month}
              style={{
                gridColumn: `${m.weekIndex + 1} / span 3`,
                gridRow: 1,
              }}
              className={cn(
                'font-medium text-slate-500 whitespace-nowrap leading-none',
                isExpanded ? 'text-xs' : 'text-[11px]',
              )}
            >
              {m.label}
            </div>
          ))}
        </div>
      </div>

      {/* Weekday labels + cells */}
      <div className="flex items-start">
        <div
          className={cn('shrink-0 grid pr-2', isExpanded ? 'w-8' : 'w-7')}
          style={{
            gridTemplateRows: `repeat(7, ${cellPx}px)`,
            gap: `${gapPx}px`,
          }}
          aria-hidden="true"
        >
          {WEEKDAY_ROWS.map((row) => (
            <div
              key={row.index}
              title={row.fullLabel}
              style={{ height: `${cellPx}px` }}
              className={cn(
                'flex items-center justify-end font-medium text-slate-500 leading-none',
                isExpanded ? 'text-[11px]' : 'text-[10px]',
              )}
            >
              {row.shortLabel}
            </div>
          ))}
        </div>

        {/* Buffer padding around grid prevents bottom-row micro-jitter */}
        <div
          role="grid"
          aria-label={`Lịch nhiệt năm ${summary.year}`}
          onMouseLeave={onScheduleHideTooltip}
          className="grid p-1.5 -m-1.5"
          style={{
            gridTemplateColumns: `repeat(${weekCount}, ${cellPx}px)`,
            gap: `${gapPx}px`,
          }}
        >
          {summary.weeks.map((week) => (
            <div
              key={week.weekStartKey}
              role="row"
              className="grid"
              style={{
                gridTemplateRows: `repeat(7, ${cellPx}px)`,
                gap: `${gapPx}px`,
              }}
            >
              {week.days.map((day) => {
                if (!day.inSelectedYear) {
                  return (
                    <div
                      key={day.dateKey}
                      role="gridcell"
                      aria-hidden="true"
                      style={{ width: `${cellPx}px`, height: `${cellPx}px` }}
                      className="rounded-[2px] bg-transparent"
                    />
                  );
                }

                const isSelected = selectedDateKey === day.dateKey;

                return (
                  <button
                    key={day.dateKey}
                    type="button"
                    role="gridcell"
                    aria-label={buildCellAriaLabel(day)}
                    aria-pressed={isSelected}
                    onClick={() => onSelectDay(day)}
                    onMouseEnter={(e) => onHoverCell(e.currentTarget, day)}
                    onFocus={(e) => onHoverCell(e.currentTarget, day)}
                    onBlur={onImmediateHideTooltip}
                    style={{ width: `${cellPx}px`, height: `${cellPx}px` }}
                    className={cn(
                      'border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-1',
                      isExpanded ? 'rounded-[3px]' : 'rounded-[2px]',
                      LEVEL_SWATCH_CLASSES[day.level],
                      LEVEL_HOVER_CLASSES[day.level],
                      isSelected && 'ring-2 ring-indigo-600 ring-offset-1',
                    )}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export function ContributionHeatmap({
  summary,
  selectedDateKey,
  selectedMemberName,
  availableYears,
  selectedYear,
  onChangeYear,
  onSelectDay,
}: ContributionHeatmapProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cellPx = isExpanded ? 17 : 14;
  const gapPx = isExpanded ? 4 : 3;

  const cancelHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => cancelHideTimer(), [cancelHideTimer]);

  const showTooltipForElement = useCallback(
    (el: HTMLElement, day: HeatmapDayCell) => {
      cancelHideTimer();
      const rect = el.getBoundingClientRect();
      const clampedX = Math.min(
        Math.max(rect.left + rect.width / 2, 130),
        typeof window !== 'undefined' ? window.innerWidth - 130 : rect.left,
      );
      const placeBelow = rect.top < 96;
      const nextY = placeBelow ? rect.bottom + 8 : rect.top - 8;

      setTooltip((prev) => {
        if (
          prev &&
          prev.day.dateKey === day.dateKey &&
          Math.abs(prev.x - clampedX) < 1 &&
          Math.abs(prev.y - nextY) < 1
        ) {
          return prev;
        }
        return {
          day,
          x: clampedX,
          y: nextY,
          placeBelow,
        };
      });
    },
    [cancelHideTimer],
  );

  const scheduleHideTooltip = useCallback(() => {
    cancelHideTimer();
    hideTimerRef.current = setTimeout(() => {
      setTooltip(null);
      hideTimerRef.current = null;
    }, 80);
  }, [cancelHideTimer]);

  const immediateHideTooltip = useCallback(() => {
    cancelHideTimer();
    setTooltip(null);
  }, [cancelHideTimer]);

  return (
    <section
      aria-label={`Biểu đồ lịch nhiệt công việc hoàn thành năm ${summary.year}`}
      className={cn(
        'rounded-2xl border border-slate-200/80 bg-white/95 shadow-2xs',
        isExpanded ? 'p-4 sm:p-5 space-y-3.5' : 'p-3.5 sm:p-4 space-y-2.5',
      )}
    >
      {/* Compact secondary header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-slate-800">
              Nhịp hoàn thành trong năm {summary.year}
            </h3>
            <span className="text-[11px] font-medium text-slate-500 tabular-nums">
              {selectedMemberName ? `${selectedMemberName}: ` : 'Toàn team: '}
              <strong className="text-emerald-700">{summary.totalCompleted}</strong> việc ·{' '}
              <strong className="text-slate-700">{summary.activeDaysCount}</strong> ngày có việc xong
              {summary.peakDay && (
                <>
                  {' · '}Cao nhất{' '}
                  <strong className="text-slate-700">
                    {summary.peakDay.count} việc
                  </strong>{' '}
                  ({formatShortDateVi(summary.peakDay.dateKey)})
                </>
              )}
            </span>
          </div>
          {isExpanded && (
            <p className="text-[11px] text-slate-500 mt-0.5">
              {selectedMemberName
                ? `Công việc do ${selectedMemberName} chuyển sang Hoàn thành theo ngày (múi giờ Asia/Ho_Chi_Minh)`
                : 'Tổng công việc ở trạng thái Hoàn thành theo ngày hoàn thành (múi giờ Asia/Ho_Chi_Minh)'}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 ml-auto shrink-0">
          <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
            <CalendarDays className="h-3.5 w-3.5 text-slate-500" />
            <select
              aria-label="Chọn năm cho lịch nhiệt"
              value={selectedYear}
              onChange={(e) => onChangeYear(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-slate-50/80 px-2 py-1 text-[11px] font-semibold text-slate-700 focus:border-indigo-400 focus:bg-white focus:outline-none cursor-pointer tabular-nums"
            >
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  Năm {yr}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
          >
            {isExpanded ? (
              <>
                <Minimize2 className="h-3 w-3" />
                <span>Thu gọn</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3 w-3" />
                <span>Mở rộng</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scrollable heatmap */}
      <div
        className="w-full overflow-x-auto xl:overflow-visible py-2"
        onScroll={immediateHideTooltip}
      >
        <HeatmapGrid
          summary={summary}
          selectedDateKey={selectedDateKey}
          selectedMemberName={selectedMemberName}
          isExpanded={isExpanded}
          cellPx={cellPx}
          gapPx={gapPx}
          onSelectDay={onSelectDay}
          onHoverCell={showTooltipForElement}
          onScheduleHideTooltip={scheduleHideTooltip}
          onImmediateHideTooltip={immediateHideTooltip}
        />
      </div>

      {/* Compact legend + interaction hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-100 text-[11px] text-slate-500">
        <span>
          Bấm ô ngày để xem chi tiết hoàn thành &amp; hoạt động khác.
        </span>

        <div
          className="flex items-center gap-1.5 ml-auto"
          aria-label="Chú giải mức màu số công việc hoàn thành"
        >
          <span className="text-[10px] font-medium text-slate-400">Ít hơn</span>
          <div className="flex items-center gap-1">
            {LEGEND_ITEMS.map((item) => (
              <span
                key={item.level}
                className="inline-flex items-center gap-0.5 text-[10px] font-medium text-slate-500 tabular-nums"
              >
                <span
                  className={cn(
                    'inline-block rounded-[3px] border',
                    isExpanded ? 'h-3.5 w-3.5' : 'h-3 w-3',
                    LEVEL_SWATCH_CLASSES[item.level],
                  )}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
          <span className="text-[10px] font-medium text-slate-400">Nhiều hơn</span>
        </div>
      </div>

      {/* Floating tooltip portaled to document.body */}
      {tooltip &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="tooltip"
            style={{
              left: tooltip.x,
              top: tooltip.y,
              transform: tooltip.placeBelow
                ? 'translate(-50%, 0)'
                : 'translate(-50%, -100%)',
            }}
            className="pointer-events-none fixed z-50 rounded-xl border border-slate-200 bg-slate-900 px-3 py-2 text-xs text-white shadow-lg whitespace-nowrap"
          >
            <div className="font-semibold text-white">
              {formatFullDateVi(tooltip.day.dateKey)}
            </div>
            <div className="text-slate-200 mt-0.5 tabular-nums">
              {selectedMemberName ? (
                <>
                  <strong className="text-emerald-300">{selectedMemberName}</strong>:{' '}
                  {tooltip.day.completedCount} công việc hoàn thành
                </>
              ) : (
                <>
                  <strong className="text-emerald-300">
                    {tooltip.day.completedCount}
                  </strong>{' '}
                  công việc hoàn thành
                </>
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
