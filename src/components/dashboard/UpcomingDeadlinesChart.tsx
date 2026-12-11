'use client';

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { formatDateVi } from '@/lib/dateUtils';
import { cn } from '@/lib/utils';
import type { UpcomingDeadlineDatum } from '@/lib/dashboardMetrics';

interface UpcomingDeadlinesChartProps {
  data: UpcomingDeadlineDatum[];
  horizonDays: 7 | 14;
  onChangeHorizon: (days: 7 | 14) => void;
  onSelectBar?: (item: UpcomingDeadlineDatum) => void;
}

const KIND_COLOR: Record<UpcomingDeadlineDatum['kind'], string> = {
  overdue: '#e11d48', // rose-600
  today: '#ea580c',   // orange-600
  busy: '#f59e0b',    // amber-500
  normal: '#6366f1',  // indigo-500
};

const KIND_LABEL: Record<UpcomingDeadlineDatum['kind'], string> = {
  overdue: 'Đã quá hạn',
  today: 'Đến hạn hôm nay',
  busy: 'Ngày có nhiều việc (≥ 2)',
  normal: 'Đến hạn sắp tới',
};

export function UpcomingDeadlinesChart({
  data,
  horizonDays,
  onChangeHorizon,
  onSelectBar,
}: UpcomingDeadlinesChartProps) {
  return (
    <ChartCard
      title="Hạn công việc sắp tới"
      subtitle={`Số công việc đang mở đến hạn trong ${horizonDays} ngày tới và việc quá hạn`}
      headerRight={
        <div className="inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200/80">
          {([7, 14] as const).map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => onChangeHorizon(days)}
              className={cn(
                'rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer',
                horizonDays === days
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900',
              )}
            >
              {days} ngày
            </button>
          ))}
        </div>
      }
      isEmpty={data.length === 0}
      emptyTitle={`Không có việc đến hạn trong ${horizonDays} ngày tới`}
      emptyDescription="Các công việc chưa đặt hạn hoàn thành hoặc đã xong sẽ không hiển thị ở biểu đồ này."
      footerNote={
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-rose-600" />
            Quá hạn
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-orange-600" />
            Hôm nay
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" />
            Nhiều việc (≥ 2)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-indigo-500" />
            Bình thường
          </span>
        </div>
      }
    >
      <div className="h-[250px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="label"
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
              cursor={{ fill: 'rgba(241, 245, 249, 0.7)' }}
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const row = payload[0]?.payload as UpcomingDeadlineDatum | undefined;
                if (!row) return null;
                return (
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg text-xs max-w-xs">
                    <div className="font-bold text-slate-900">
                      {row.dateStr ? `Ngày ${formatDateVi(row.dateStr)}` : 'Công việc quá hạn'} ·{' '}
                      <span className="tabular-nums">{row.count} việc</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mb-1.5">
                      {KIND_LABEL[row.kind]}
                    </div>
                    <ul className="space-y-0.5 text-slate-700 list-disc pl-4">
                      {row.titles.slice(0, 3).map((title, idx) => (
                        <li key={idx} className="truncate">
                          {title}
                        </li>
                      ))}
                      {row.titles.length > 3 && (
                        <li className="text-slate-400">
                          ...và {row.titles.length - 3} việc khác
                        </li>
                      )}
                    </ul>
                  </div>
                );
              }}
            />
            <Bar
              dataKey="count"
              name="Số công việc đến hạn"
              radius={[4, 4, 0, 0]}
              cursor="pointer"
              onClick={(entry) => {
                const row = (entry as { payload?: UpcomingDeadlineDatum })?.payload;
                if (row && onSelectBar) onSelectBar(row);
              }}
            >
              {data.map((entry) => (
                <Cell key={entry.key} fill={KIND_COLOR[entry.kind]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
