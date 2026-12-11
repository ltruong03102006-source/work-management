'use client';

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { UserPlus } from 'lucide-react';
import { ChartCard } from '@/components/dashboard/ChartCard';
import type { MemberWorkloadDatum } from '@/lib/dashboardMetrics';
import type { MemberId } from '@/types/task';

interface MemberWorkloadChartProps {
  rows: MemberWorkloadDatum[];
  unassignedOpenCount: number;
  onDrillDownMember: (memberId: MemberId | 'unassigned', onlyOverdue?: boolean) => void;
}

export function MemberWorkloadChart({
  rows,
  unassignedOpenCount,
  onDrillDownMember,
}: MemberWorkloadChartProps) {
  const hasAnyWorkload =
    rows.some((r) => r.totalOpen > 0) || unassignedOpenCount > 0;

  return (
    <ChartCard
      title="Khối lượng công việc theo thành viên"
      subtitle="So sánh việc đang mở (chưa quá hạn và quá hạn) — không tính việc đã hoàn thành"
      headerRight={
        <button
          type="button"
          onClick={() => onDrillDownMember('unassigned')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer tabular-nums"
          title="Xem các công việc chưa phân công trên Bảng công việc"
        >
          <UserPlus className="h-3.5 w-3.5 text-amber-700" />
          Chưa phân công: {unassignedOpenCount}
        </button>
      }
      isEmpty={!hasAnyWorkload}
      emptyTitle="Chưa có công việc đang mở"
      emptyDescription="Tất cả công việc đã hoàn thành hoặc chưa có việc mới được giao."
      footerNote={
        <span>
          Bấm vào thanh của thành viên hoặc huy hiệu <strong>Chưa phân công</strong> để mở danh sách tương ứng.
        </span>
      }
    >
      <div className="h-[250px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={rows}
            layout="vertical"
            margin={{ top: 8, right: 16, left: 8, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
            <XAxis
              type="number"
              allowDecimals={false}
              tick={{ fill: '#64748b', fontSize: 11 }}
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={64}
              tick={{ fill: '#0f172a', fontSize: 12, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(241, 245, 249, 0.7)' }}
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const row = payload[0]?.payload as MemberWorkloadDatum | undefined;
                if (!row) return null;
                return (
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg text-xs">
                    <div className="font-bold text-slate-900 mb-1.5">
                      {row.name} · Tổng đang mở: {row.totalOpen} việc
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-1.5 text-slate-700">
                          <span className="h-2.5 w-2.5 rounded-xs bg-blue-500" />
                          Chưa quá hạn
                        </span>
                        <span className="font-semibold text-slate-900 tabular-nums">
                          {row.onTrack} việc
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-1.5 text-slate-700">
                          <span className="h-2.5 w-2.5 rounded-xs bg-rose-600" />
                          Quá hạn
                        </span>
                        <span className="font-semibold text-rose-700 tabular-nums">
                          {row.overdue} việc
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
              iconType="square"
            />
            <Bar
              dataKey="onTrack"
              name="Chưa quá hạn"
              stackId="load"
              fill="#3b82f6"
              cursor="pointer"
              onClick={(entry) => {
                const row = (entry as { payload?: MemberWorkloadDatum })?.payload;
                if (row) onDrillDownMember(row.memberId, false);
              }}
            />
            <Bar
              dataKey="overdue"
              name="Quá hạn"
              stackId="load"
              fill="#e11d48"
              radius={[0, 4, 4, 0]}
              cursor="pointer"
              onClick={(entry) => {
                const row = (entry as { payload?: MemberWorkloadDatum })?.payload;
                if (row) onDrillDownMember(row.memberId, true);
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
