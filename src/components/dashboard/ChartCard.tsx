'use client';

import React from 'react';
import { BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChartCardProps {
  title: string;
  subtitle: string;
  headerRight?: React.ReactNode;
  footerNote?: React.ReactNode;
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function ChartCard({
  title,
  subtitle,
  headerRight,
  footerNote,
  isEmpty = false,
  emptyTitle = 'Chưa có dữ liệu phù hợp',
  emptyDescription = 'Thử thay đổi bộ lọc thời gian hoặc thành viên để xem dữ liệu.',
  emptyAction,
  children,
  className,
}: ChartCardProps) {
  return (
    <section
      className={cn(
        'min-w-0 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs flex flex-col justify-between gap-3',
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        {headerRight && <div className="shrink-0">{headerRight}</div>}
      </div>

      {isEmpty ? (
        <div className="min-h-[240px] rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 flex flex-col items-center justify-center text-center">
          <BarChart3 className="h-8 w-8 text-slate-300 mb-2" />
          <p className="text-xs sm:text-sm font-semibold text-slate-700">{emptyTitle}</p>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">{emptyDescription}</p>
          {emptyAction && <div className="mt-3">{emptyAction}</div>}
        </div>
      ) : (
        <div className="w-full min-w-0">{children}</div>
      )}

      {footerNote && (
        <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
          {footerNote}
        </div>
      )}
    </section>
  );
}
