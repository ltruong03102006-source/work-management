import type { Metadata } from 'next';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata: Metadata = {
  title: 'Redai · Bảng công việc Team 3 người',
  description:
    'Ứng dụng quản lý công việc hằng ngày cho nhóm nhỏ gồm bảng Kanban, báo cáo họp đầu ngày và theo dõi tiến độ.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased bg-slate-50 text-slate-900">
        {children}
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
