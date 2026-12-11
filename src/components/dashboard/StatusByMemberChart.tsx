'use client';

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartCard } from '@/components/dashboard/ChartCard';
import type { StatusByMemberDatum } from '@/lib/dashboardMetrics';
import type { MemberId, TaskStatus } from '@/types/task';

interface StatusByMemberChartProps {
  data: StatusByMemberDatum[];
  onDrillDown: (target: {
    assigneeId: MemberId | 'unassigned';
    status?: TaskStatus;
  }) => void;
}

const STATUS_SERIES: Array<{
  key: TaskStatus;
  label: string;
  color: string;
}> = [
  { key: 'todo', label: 'Cần làm', color: '#94a3b8' },
  { key: 'in_progress', label: 'Đang làm', color: '#3b82f6' },
  { key: 'waiting', label: 'Đang chờ', color: '#f59e0b' },
  { key: 'done', label: 'Hoàn thành', color: '#10b981' },
];

function isTopSegmentForRow(
  row: StatusByMemberDatum | undefined,
  currentKey: TaskStatus,
): boolean {
  if (!row) return currentKey === 'done';
  for (let i = STATUS_SERIES.length - 1; i >= 0; i -= 1) {
    const key = STATUS_SERIES[i].key;
    if (row[key] > 0) {
      return key === currentKey;
    }
  }
  return false;
}

export function StatusByMemberChart({
  data,
  onDrillDown,
}: StatusByMemberChartProps) {
  const hasAnyTask = data.some(
    (d) => d.todo + d.in_progress + d.waiting + d.done > 0,
  );

  const handleBarClick = (entry: unknown, status: TaskStatus) => {
    const payload = (entry as { payload?: StatusByMemberDatum } | undefined)?.payload;
    if (!payload) return;
    onDrillDown({ assigneeId: payload.memberId, status });
  };

  return (
    <ChartCard
      title="Công việc theo trạng thái"
      subtitle="Phân bổ theo người phụ trách (bấm vào cột để mở bảng đã lọc)"
      isEmpty={!hasAnyTask}
      emptyTitle="Chưa có công việc nào khớp bộ lọc"
      emptyDescription="Hãy tạo công việc mới hoặc nới rộng bộ lọc thành viên / khoảng thời gian."
    >
      <div className="h-[265px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#334155', fontSize: 12 }}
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
              content={({ active, payload, label }) => {
                if (!active || !payload || payload.length === 0) return null;
                const row = payload[0]?.payload as StatusByMemberDatum | undefined;
                return (
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg text-xs">
                    <div className="font-bold text-slate-900 mb-1.5">
                      {label} · Đang mở: {row?.openTotal ?? 0} việc
                    </div>
                    <div className="space-y-1">
                      {payload.map((item) => (
                        <div
                          key={String(item.dataKey)}
                          className="flex items-center justify-between gap-4"
                        >
                          <span className="inline-flex items-center gap-1.5 text-slate-700">
                            <span
                              className="h-2.5 w-2.5 rounded-xs shrink-0"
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
                  </div>
                );
              }}
            />
            <Legend
              content={() => (
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2 text-xs text-slate-600">
                  {STATUS_SERIES.map((series) => (
                    <span
                      key={series.key}
                      className="inline-flex items-center gap-1.5 font-medium"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: series.color }}
                      />
                      <span>{series.label}</span>
                    </span>
                  ))}
                </div>
              )}
            />
            {STATUS_SERIES.map((series) => (
              <Bar
                key={series.key}
                dataKey={series.key}
                name={series.label}
                stackId="status"
                fill={series.color}
                cursor="pointer"
                shape={(props: unknown) => {
                  const barProps = props as {
                    x?: number;
                    y?: number;
                    width?: number;
                    height?: number;
                    fill?: string;
                    payload?: StatusByMemberDatum;
                  };
                  if (
                    !barProps.width ||
                    !barProps.height ||
                    barProps.height <= 0
                  ) {
                    return <g />;
                  }
                  const isTop = isTopSegmentForRow(barProps.payload, series.key);
                  return (
                    <Rectangle
                      x={barProps.x}
                      y={barProps.y}
                      width={barProps.width}
                      height={barProps.height}
                      fill={barProps.fill}
                      radius={isTop ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                    />
                  );
                }}
                onClick={(entry) => handleBarClick(entry, series.key)}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
