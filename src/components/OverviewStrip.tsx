'use client';

import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  ListTodo,
  PlayCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface OverviewMetrics {
  todo: number;
  inProgress: number;
  waiting: number;
  completedToday: number;
  dueOrOverdue: number;
  overdueOnly: number;
}

interface OverviewStripProps {
  metrics: OverviewMetrics;
  onQuickFilterStatus?: (status: 'todo' | 'in_progress' | 'waiting' | 'done' | 'overdue') => void;
}

export function OverviewStrip({ metrics, onQuickFilterStatus }: OverviewStripProps) {
  const cards = [
    {
      id: 'todo' as const,
      label: 'Việc cần làm',
      value: metrics.todo,
      hint: 'Chờ bắt đầu',
      icon: ListTodo,
      accentClass: 'text-slate-700 bg-slate-100',
      borderClass: 'border-slate-200/90 hover:border-slate-300',
      valueClass: 'text-slate-900',
    },
    {
      id: 'in_progress' as const,
      label: 'Việc đang làm',
      value: metrics.inProgress,
      hint: 'Đang triển khai',
      icon: PlayCircle,
      accentClass: 'text-blue-700 bg-blue-50',
      borderClass: 'border-blue-100 hover:border-blue-300',
      valueClass: 'text-blue-700',
    },
    {
      id: 'waiting' as const,
      label: 'Việc đang chờ',
      value: metrics.waiting,
      hint: 'Cần theo dõi phản hồi',
      icon: Clock3,
      accentClass: 'text-amber-700 bg-amber-50',
      borderClass: 'border-amber-200/80 hover:border-amber-300',
      valueClass: 'text-amber-700',
    },
    {
      id: 'done' as const,
      label: 'Hoàn thành hôm nay',
      value: metrics.completedToday,
      hint: 'Đã xong trong ngày',
      icon: CheckCircle2,
      accentClass: 'text-emerald-700 bg-emerald-50',
      borderClass: 'border-emerald-100 hover:border-emerald-300',
      valueClass: 'text-emerald-700',
    },
    {
      id: 'overdue' as const,
      label: 'Đến hạn / Quá hạn',
      value: metrics.dueOrOverdue,
      hint:
        metrics.overdueOnly > 0
          ? `${metrics.overdueOnly} việc đã quá hạn`
          : 'Cần ưu tiên xử lý',
      icon: AlertTriangle,
      accentClass:
        metrics.overdueOnly > 0
          ? 'text-rose-700 bg-rose-50'
          : 'text-orange-700 bg-orange-50',
      borderClass:
        metrics.overdueOnly > 0
          ? 'border-rose-200 hover:border-rose-300 bg-rose-50/30'
          : 'border-orange-200/80 hover:border-orange-300',
      valueClass: metrics.overdueOnly > 0 ? 'text-rose-700' : 'text-orange-700',
    },
  ];

  return (
    <section aria-label="Tổng quan nhanh" className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <button
            key={card.id}
            type="button"
            onClick={() => onQuickFilterStatus?.(card.id)}
            className={cn(
              'text-left rounded-2xl border bg-white p-3.5 sm:p-4 shadow-2xs transition-all cursor-pointer',
              card.borderClass,
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-600">
                {card.label}
              </span>
              <span
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-lg shrink-0',
                  card.accentClass,
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div className={cn('mt-2 text-2xl font-bold tabular-nums', card.valueClass)}>
              {card.value}
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500 truncate">{card.hint}</p>
          </button>
        );
      })}
    </section>
  );
}
