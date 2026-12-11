'use client';

import React, { useEffect, useState } from 'react';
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
import { ChartCard } from '@/components/dashboard/ChartCard';
import { formatDateVi } from '@/lib/dateUtils';
import { cn } from '@/lib/utils';
import type { MemberCompletionDailyDatum } from '@/lib/dashboardMetrics';
import type { MemberId, TeamMember } from '@/types/task';

interface CompletionByMemberChartProps {
  data: MemberCompletionDailyDatum[];
  members: TeamMember[];
  rangeLabel: string;
}

const MEMBER_LINE_PALETTE = [
  '#4f46e5', // indigo-600
  '#059669', // emerald-600
  '#d97706', // amber-600
  '#db2777', // pink-600
  '#0891b2', // cyan-600
  '#7c3aed', // violet-600
  '#e11d48', // rose-600
];

export function CompletionByMemberChart({
  data,
  members,
  rangeLabel,
}: CompletionByMemberChartProps) {
  const [visibleMemberIds, setVisibleMemberIds] = useState<MemberId[]>(() =>
    members.map((m) => m.id),
  );

  // Sync newly loaded members so default view shows team + all active members
  useEffect(() => {
    setVisibleMemberIds((prev) => {
      if (prev.length === 0 && members.length > 0) {
        return members.map((m) => m.id);
      }
      const validIds = new Set(members.map((m) => m.id));
      const filtered = prev.filter((id) => validIds.has(id));
      return filtered.length === prev.length ? prev : filtered;
    });
  }, [members]);

  const allSelected =
    members.length > 0 && visibleMemberIds.length === members.length;

  const toggleAllMembers = () => {
    setVisibleMemberIds(allSelected ? [] : members.map((m) => m.id));
  };

  const toggleMember = (id: MemberId) => {
    setVisibleMemberIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <ChartCard
      title="Tiến độ hoàn thành công việc theo ngày"
      subtitle={`Số việc hoàn thành mỗi ngày (tính từ completedAt) · ${rangeLabel}`}
      headerRight={
        members.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/80">
            <button
              type="button"
              onClick={toggleAllMembers}
              className={cn(
                'rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                allSelected
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900',
              )}
              aria-pressed={allSelected}
            >
              {allSelected ? 'Ẩn đường riêng' : 'Hiện tất cả TV'}
            </button>
            {members.map((m, idx) => {
              const active = visibleMemberIds.includes(m.id);
              const color = MEMBER_LINE_PALETTE[idx % MEMBER_LINE_PALETTE.length];
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMember(m.id)}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                    active
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800',
                  )}
                  aria-pressed={active}
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: active ? color : '#cbd5e1' }}
                  />
                  {m.name}
                </button>
              );
            })}
          </div>
        )
      }
      isEmpty={data.length === 0}
      emptyTitle="Chưa có công việc hoàn thành trong khoảng thời gian này"
      emptyDescription="Biểu đồ chỉ hiển thị những ngày thực sự có công việc hoàn thành (không tự tạo dữ liệu)."
      footerNote={
        <span>
          Tính từ ngày hoàn thành (<code className="rounded bg-slate-100 px-1 py-0.5 text-slate-700">completedAt</code>);
          không tự tạo dữ liệu cho ngày trống. Do hệ thống không lưu riêng người thực sự đánh dấu hoàn thành,
          các đường thành viên được nhóm theo <strong>người phụ trách hiện tại</strong>.
        </span>
      }
    >
      <div className="h-[265px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 16, left: -16, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="label"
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
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const row = payload[0]?.payload as MemberCompletionDailyDatum | undefined;
                if (!row) return null;
                return (
                  <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg text-xs max-w-xs space-y-2">
                    <div className="font-bold text-slate-900">
                      Ngày {formatDateVi(row.dateKey)} ·{' '}
                      <span className="tabular-nums text-indigo-700">
                        {row.teamTotal} việc hoàn thành
                      </span>
                    </div>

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

                    {row.titles.length > 0 && (
                      <div className="border-t border-slate-100 pt-1.5">
                        <div className="text-[11px] font-semibold text-slate-500 mb-1">
                          Công việc hoàn thành:
                        </div>
                        <ul className="space-y-0.5 text-slate-700 list-disc pl-4">
                          {row.titles.slice(0, 5).map((title, idx) => (
                            <li key={idx} className="truncate">
                              {title}
                            </li>
                          ))}
                          {row.titles.length > 5 && (
                            <li className="text-slate-400">
                              ...và {row.titles.length - 5} việc khác
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />

            <Line
              type="monotone"
              dataKey="teamTotal"
              name="Tổng team"
              stroke="#0f172a"
              strokeWidth={2.75}
              dot={{ r: 4, fill: '#0f172a', strokeWidth: 1.5, stroke: '#ffffff' }}
              activeDot={{ r: 6 }}
            />

            {members.map((m, idx) => {
              if (!visibleMemberIds.includes(m.id)) return null;
              const color = MEMBER_LINE_PALETTE[idx % MEMBER_LINE_PALETTE.length];
              return (
                <Line
                  key={m.id}
                  type="monotone"
                  dataKey={`member_${m.id}`}
                  name={m.name}
                  stroke={color}
                  strokeWidth={2}
                  strokeDasharray="4 3"
                  dot={{ r: 3.5, fill: color, strokeWidth: 1.5, stroke: '#ffffff' }}
                  activeDot={{ r: 5 }}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}
