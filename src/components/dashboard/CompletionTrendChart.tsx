'use client';

import React, { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { X } from 'lucide-react';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { STATUS_LABELS } from '@/data/teamData';
import { formatDateVi } from '@/lib/dateUtils';
import { cn } from '@/lib/utils';
import type { CompletionTrendDatum } from '@/lib/dashboardMetrics';
import type { Task } from '@/types/task';

interface CompletionTrendChartProps {
  points: CompletionTrendDatum[];
  granularity: 'day' | 'week';
  rangeLabel: string;
  onSelectTask?: (task: Task) => void;
}

export function CompletionTrendChart({
  points,
  granularity,
  rangeLabel,
  onSelectTask,
}: CompletionTrendChartProps) {
  const [showCompleted, setShowCompleted] = useState(true);
  const [showTotalTasks, setShowTotalTasks] = useState(true);
  const [selectedBucketKey, setSelectedBucketKey] = useState<string | null>(null);

  const selectedPoint = selectedBucketKey
    ? points.find((p) => p.bucketKey === selectedBucketKey) ?? null
    : null;

  const handleToggleSeries = (key: 'completed' | 'totalTasks') => {
    if (key === 'completed') {
      if (showCompleted && !showTotalTasks) return;
      setShowCompleted((prev) => !prev);
    } else {
      if (showTotalTasks && !showCompleted) return;
      setShowTotalTasks((prev) => !prev);
    }
  };

  return (
    <ChartCard
      title="Xu hướng công việc"
      subtitle={`Hoàn thành và số công việc theo ${
        granularity === 'week' ? 'tuần' : 'ngày'
      } · ${rangeLabel}`}
      headerRight={
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/80">
          <button
            type="button"
            onClick={() => handleToggleSeries('completed')}
            aria-pressed={showCompleted}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
              showCompleted
                ? 'bg-white text-emerald-800 shadow-2xs'
                : 'text-slate-500 hover:text-slate-800',
            )}
          >
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: showCompleted ? '#10b981' : '#cbd5e1' }}
            />
            Hoàn thành
          </button>
          <button
            type="button"
            onClick={() => handleToggleSeries('totalTasks')}
            aria-pressed={showTotalTasks}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
              showTotalTasks
                ? 'bg-white text-blue-800 shadow-2xs'
                : 'text-slate-500 hover:text-slate-800',
            )}
          >
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: showTotalTasks ? '#2563eb' : '#cbd5e1' }}
            />
            Số công việc
          </button>
        </div>
      }
      isEmpty={points.length === 0}
      emptyTitle="Chưa có hoạt động tạo mới hoặc hoàn thành trong khoảng này"
      emptyDescription="Hệ thống chỉ hiển thị những ngày thực sự phát sinh công việc theo múi giờ Asia/Ho_Chi_Minh (không tự tạo số liệu giả)."
    >
      <div className="h-[265px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={points}
            margin={{ top: 8, right: 16, left: -16, bottom: 4 }}
            onClick={(state) => {
              const idx = state?.activeTooltipIndex;
              if (typeof idx === 'number' && points[idx]) {
                const key = points[idx].bucketKey;
                setSelectedBucketKey((prev) => (prev === key ? null : key));
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="label"
              minTickGap={24}
              interval="preserveStartEnd"
              tick={{ fill: '#334155', fontSize: 11 }}
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const row = payload[0]?.payload as CompletionTrendDatum | undefined;
                if (!row) return null;
                const dateLabel =
                  granularity === 'week'
                    ? `Tuần bắt đầu ${formatDateVi(row.bucketKey)}`
                    : `Ngày ${formatDateVi(row.bucketKey)}`;
                return (
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg text-xs max-w-xs space-y-1.5">
                    <div className="font-bold text-slate-900">{dateLabel}</div>
                    <div className="space-y-1">
                      {payload.map((item) => (
                        <div
                          key={String(item.dataKey)}
                          className="flex items-center justify-between gap-4"
                        >
                          <span className="inline-flex items-center gap-1.5 text-slate-700">
                            <span
                              className="h-2.5 w-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: item.color }}
                            />
                            {item.name}
                          </span>
                          <span className="font-semibold text-slate-900 tabular-nums">
                            {item.value} việc
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="text-[11px] text-indigo-600 pt-1 border-t border-slate-100">
                      Bấm vào điểm để xem danh sách công việc
                    </div>
                  </div>
                );
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px', paddingTop: '8px', cursor: 'pointer' }}
              onClick={(entry) => {
                if (entry?.dataKey === 'completed') handleToggleSeries('completed');
                if (entry?.dataKey === 'totalTasks') handleToggleSeries('totalTasks');
              }}
            />
            {showCompleted && (
              <Line
                type="monotone"
                dataKey="completed"
                name="Hoàn thành mỗi ngày"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#10b981', strokeWidth: 1.5, stroke: '#ffffff' }}
                activeDot={{ r: 6, cursor: 'pointer' }}
              />
            )}
            {showTotalTasks && (
              <Line
                type="monotone"
                dataKey="totalTasks"
                name="Số công việc"
                stroke="#2563eb"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#2563eb', strokeWidth: 1.5, stroke: '#ffffff' }}
                activeDot={{ r: 6, cursor: 'pointer' }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {selectedPoint && (
        <div className="mt-3 rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-3 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-slate-900">
              {granularity === 'week'
                ? `Tuần bắt đầu ${formatDateVi(selectedPoint.bucketKey)}`
                : `Chi tiết ngày ${formatDateVi(selectedPoint.bucketKey)}`}
            </span>
            <button
              type="button"
              onClick={() => setSelectedBucketKey(null)}
              className="rounded p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Đóng chi tiết ngày"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="rounded-lg bg-white border border-emerald-200/70 p-2 space-y-1">
              <div className="font-semibold text-emerald-800">
                Hoàn thành ({selectedPoint.completedTasks.length})
              </div>
              {selectedPoint.completedTasks.length === 0 ? (
                <p className="text-[11px] text-slate-400">Không có việc hoàn thành</p>
              ) : (
                <ul className="space-y-1 max-h-28 overflow-y-auto">
                  {selectedPoint.completedTasks.map((task) => (
                    <li key={`done-${task.id}`}>
                      <button
                        type="button"
                        onClick={() => onSelectTask?.(task)}
                        className="w-full text-left truncate text-[11px] font-medium text-slate-800 hover:text-indigo-700 cursor-pointer"
                      >
                        • {task.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg bg-white border border-blue-200/70 p-2 space-y-1">
              <div className="font-semibold text-blue-800">
                Số công việc ({selectedPoint.tasksUpToDate.length})
              </div>
              {selectedPoint.tasksUpToDate.length === 0 ? (
                <p className="text-[11px] text-slate-400">Chưa có công việc nào</p>
              ) : (
                <ul className="space-y-1 max-h-28 overflow-y-auto">
                  {selectedPoint.tasksUpToDate.map((task) => (
                    <li key={`total-${task.id}`}>
                      <button
                        type="button"
                        onClick={() => onSelectTask?.(task)}
                        className="w-full text-left truncate text-[11px] font-medium text-slate-800 hover:text-blue-700 cursor-pointer"
                      >
                        • {task.title}{' '}
                        <span className="text-slate-400">({STATUS_LABELS[task.status]})</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </ChartCard>
  );
}
