import { DEFAULT_TEAM_ID } from '@/data/teamData';
import { getLocalDateString, getRelativeIsoString } from '@/lib/dateUtils';
import type { Task } from '@/types/task';

/**
 * Generates realistic sample tasks relative to the current date so that
 * "today", "overdue", and "completed today" indicators always stay relevant.
 */
export function createInitialMockTasks(baseDate = new Date()): Task[] {
  const today = getLocalDateString(0, baseDate);
  const tomorrow = getLocalDateString(1, baseDate);
  const inTwoDays = getLocalDateString(2, baseDate);
  const inThreeDays = getLocalDateString(3, baseDate);
  const yesterday = getLocalDateString(-1, baseDate);
  const twoDaysAgo = getLocalDateString(-2, baseDate);

  return [
    {
      id: 'task-101',
      teamId: DEFAULT_TEAM_ID,
      title: 'Gửi báo giá gói triển khai tháng 12 cho khách Minh Khang',
      description:
        'Hoàn thiện bảng chi phí 2 phương án cơ bản và nâng cao kèm lịch triển khai 2 tuần.',
      status: 'in_progress',
      priority: 'high',
      createdById: 'an',
      assigneeIds: ['an', 'chi'],
      dueDate: today,
      category: 'Khách hàng',
      attachments: [
        {
          id: 'att-1',
          name: 'Bao-gia-Minh-Khang-v2.pdf',
          sizeLabel: '420 KB',
          uploadedById: 'an',
          createdAt: getRelativeIsoString(-1, 10, 20, baseDate),
        },
        {
          id: 'att-2',
          name: 'Slide-goi-nang-cao.pdf',
          sizeLabel: '1.8 MB',
          uploadedById: 'chi',
          createdAt: getRelativeIsoString(-1, 16, 18, baseDate),
        },
      ],
      attachmentsCount: 2,
      comments: [
        {
          id: 'cmt-1',
          authorId: 'chi',
          authorName: 'Chi',
          content: 'Mình đã cập nhật slide giới thiệu gói nâng cao trong file đính kèm.',
          createdAt: getRelativeIsoString(-1, 16, 20, baseDate),
        },
        {
          id: 'cmt-2',
          authorId: 'an',
          authorName: 'An',
          content: 'Đã nhận, mình đang rà lại đơn giá trước khi gửi khách trưa nay.',
          createdAt: getRelativeIsoString(0, 8, 30, baseDate),
        },
      ],
      history: [
        {
          id: 'his-2',
          actorId: 'an',
          actorName: 'An',
          action: 'Chuyển trạng thái từ Cần làm sang Đang làm',
          changes: [
            {
              field: 'status',
              fieldLabel: 'Trạng thái',
              oldValue: 'Cần làm',
              newValue: 'Đang làm',
            },
          ],
          timestamp: getRelativeIsoString(0, 8, 25, baseDate),
        },
        {
          id: 'his-1',
          actorId: 'an',
          actorName: 'An',
          action: 'Tạo công việc mới',
          timestamp: getRelativeIsoString(-1, 10, 15, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-1, 10, 15, baseDate),
      updatedAt: getRelativeIsoString(0, 8, 30, baseDate),
      completedAt: null,
    },
    {
      id: 'task-102',
      teamId: DEFAULT_TEAM_ID,
      title: 'Kiểm tra lại webhook đồng bộ đơn hàng từ Redai',
      description:
        'Đối chiếu payload khi khách đặt đơn mới và xử lý trường hợp thiếu số điện thoại.',
      status: 'in_progress',
      priority: 'high',
      createdById: 'an',
      assigneeIds: ['binh'],
      dueDate: yesterday, // Quá hạn
      category: 'Kỹ thuật',
      attachments: [
        {
          id: 'att-3',
          name: 'webhook-payload-error.json',
          sizeLabel: '14 KB',
          uploadedById: 'binh',
          createdAt: getRelativeIsoString(-1, 9, 12, baseDate),
        },
      ],
      attachmentsCount: 1,
      comments: [
        {
          id: 'cmt-3',
          authorId: 'binh',
          authorName: 'Bình',
          content: 'Đã tái hiện được lỗi khi đơn thiếu SĐT, đang viết bản vá.',
          createdAt: getRelativeIsoString(0, 8, 45, baseDate),
        },
      ],
      history: [
        {
          id: 'his-4',
          actorId: 'binh',
          actorName: 'Bình',
          action: 'Chuyển trạng thái từ Cần làm sang Đang làm',
          changes: [
            {
              field: 'status',
              fieldLabel: 'Trạng thái',
              oldValue: 'Cần làm',
              newValue: 'Đang làm',
            },
          ],
          timestamp: getRelativeIsoString(-1, 9, 10, baseDate),
        },
        {
          id: 'his-3',
          actorId: 'an',
          actorName: 'An',
          action: 'Giao việc cho Bình · Mức ưu tiên Cao',
          timestamp: getRelativeIsoString(-2, 14, 0, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-2, 14, 0, baseDate),
      updatedAt: getRelativeIsoString(0, 8, 45, baseDate),
      completedAt: null,
    },
    {
      id: 'task-103',
      teamId: DEFAULT_TEAM_ID,
      title: 'Chờ chị Hương (Kế toán) duyệt ngân sách quảng cáo tuần này',
      description:
        'Đã gửi bảng dự trù 12 triệu cho chiến dịch cuối năm qua email và nhóm chat.',
      status: 'waiting',
      priority: 'high',
      createdById: 'chi',
      assigneeIds: ['chi'],
      dueDate: today,
      category: 'Vận hành',
      waitingNote: 'Chờ chị Hương (Kế toán) phản hồi duyệt ngân sách',
      attachments: [
        {
          id: 'att-4',
          name: 'Du-tru-ngan-sach-T12.xlsx',
          sizeLabel: '86 KB',
          uploadedById: 'chi',
          createdAt: getRelativeIsoString(-1, 17, 2, baseDate),
        },
      ],
      attachmentsCount: 1,
      comments: [
        {
          id: 'cmt-4',
          authorId: 'chi',
          authorName: 'Chi',
          content: 'Đã nhắn nhắc nhẹ lúc 8h30 sáng nay.',
          createdAt: getRelativeIsoString(0, 8, 35, baseDate),
        },
      ],
      history: [
        {
          id: 'his-5',
          actorId: 'chi',
          actorName: 'Chi',
          action: 'Chuyển trạng thái từ Đang làm sang Đang chờ',
          changes: [
            {
              field: 'status',
              fieldLabel: 'Trạng thái',
              oldValue: 'Đang làm',
              newValue: 'Đang chờ',
            },
            {
              field: 'waitingNote',
              fieldLabel: 'Ghi chú chờ',
              oldValue: null,
              newValue: 'Chờ chị Hương (Kế toán) phản hồi duyệt ngân sách',
            },
          ],
          timestamp: getRelativeIsoString(-1, 17, 5, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-2, 11, 0, baseDate),
      updatedAt: getRelativeIsoString(0, 8, 35, baseDate),
      completedAt: null,
    },
    {
      id: 'task-104',
      teamId: DEFAULT_TEAM_ID,
      title: 'Thiết kế 3 mẫu banner thông báo lịch nghỉ Tết Dương lịch',
      description:
        'Kích thước cho Facebook, Zalo OA và banner đầu trang web theo bộ nhận diện mới.',
      status: 'waiting',
      priority: 'normal',
      createdById: 'chi',
      assigneeIds: ['chi'],
      dueDate: twoDaysAgo, // Quá hạn & đang chờ
      category: 'Thiết kế',
      waitingNote: 'Chờ An chốt nội dung ngày nghỉ chính thức của công ty',
      attachments: [
        {
          id: 'att-5',
          name: 'Banner-FB-1200x628.png',
          sizeLabel: '610 KB',
          uploadedById: 'chi',
          createdAt: getRelativeIsoString(-2, 15, 35, baseDate),
        },
        {
          id: 'att-6',
          name: 'Banner-Zalo-OA.png',
          sizeLabel: '540 KB',
          uploadedById: 'chi',
          createdAt: getRelativeIsoString(-2, 15, 36, baseDate),
        },
        {
          id: 'att-7',
          name: 'Banner-Web-Hero.png',
          sizeLabel: '790 KB',
          uploadedById: 'chi',
          createdAt: getRelativeIsoString(-2, 15, 38, baseDate),
        },
      ],
      attachmentsCount: 3,
      comments: [],
      history: [
        {
          id: 'his-6',
          actorId: 'chi',
          actorName: 'Chi',
          action: 'Đính kèm 3 bản nháp và chuyển sang Đang chờ',
          changes: [
            {
              field: 'status',
              fieldLabel: 'Trạng thái',
              oldValue: 'Đang làm',
              newValue: 'Đang chờ',
            },
            {
              field: 'waitingNote',
              fieldLabel: 'Ghi chú chờ',
              oldValue: null,
              newValue: 'Chờ An chốt nội dung ngày nghỉ chính thức của công ty',
            },
          ],
          timestamp: getRelativeIsoString(-2, 15, 40, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-4, 9, 30, baseDate),
      updatedAt: getRelativeIsoString(-2, 15, 40, baseDate),
      completedAt: null,
    },
    {
      id: 'task-105',
      teamId: DEFAULT_TEAM_ID,
      title: 'Tổng hợp danh sách khách hàng chưa gia hạn trong tháng 12',
      description:
        'Lọc các tài khoản sắp hết hạn trong 14 ngày tới để cả nhóm chia nhau gọi nhắc.',
      status: 'todo',
      priority: 'normal',
      createdById: 'an',
      assigneeIds: [], // Chưa phân công
      dueDate: tomorrow,
      category: 'Khách hàng',
      attachments: [],
      attachmentsCount: 0,
      comments: [],
      history: [
        {
          id: 'his-7',
          actorId: 'an',
          actorName: 'An',
          action: 'Tạo công việc mới (chưa phân công)',
          timestamp: getRelativeIsoString(0, 8, 10, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(0, 8, 10, baseDate),
      updatedAt: getRelativeIsoString(0, 8, 10, baseDate),
      completedAt: null,
    },
    {
      id: 'task-106',
      teamId: DEFAULT_TEAM_ID,
      title: 'Dọn dẹp lại thư mục tài liệu hướng dẫn nội bộ trên Drive',
      description:
        'Gom các file quy trình giao việc cũ vào mục Lưu trữ để thành viên mới dễ tìm.',
      status: 'todo',
      priority: 'low',
      createdById: 'chi',
      assigneeIds: ['chi'],
      dueDate: inThreeDays,
      category: 'Vận hành',
      attachments: [],
      attachmentsCount: 0,
      comments: [],
      history: [
        {
          id: 'his-8',
          actorId: 'chi',
          actorName: 'Chi',
          action: 'Tạo công việc mới',
          timestamp: getRelativeIsoString(-1, 14, 20, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-1, 14, 20, baseDate),
      updatedAt: getRelativeIsoString(-1, 14, 20, baseDate),
      completedAt: null,
    },
    {
      id: 'task-107',
      teamId: DEFAULT_TEAM_ID,
      title: 'Viết hướng dẫn nhanh 1 trang cho tính năng xuất báo cáo CSV',
      description: 'Kèm 2 ảnh minh họa các bước bấm xuất file và mở bằng Excel không lỗi font.',
      status: 'todo',
      priority: 'normal',
      createdById: 'an',
      assigneeIds: ['binh'],
      dueDate: inTwoDays,
      category: 'Nội dung',
      attachments: [
        {
          id: 'att-8',
          name: 'Huong-dan-xuat-CSV-nhap.docx',
          sizeLabel: '128 KB',
          uploadedById: 'an',
          createdAt: getRelativeIsoString(-1, 11, 41, baseDate),
        },
      ],
      attachmentsCount: 1,
      comments: [
        {
          id: 'cmt-5',
          authorId: 'an',
          authorName: 'An',
          content: 'Nhớ thêm lưu ý chọn UTF-8 cho các bạn bên vận hành nhé Bình.',
          createdAt: getRelativeIsoString(-1, 11, 45, baseDate),
        },
      ],
      history: [
        {
          id: 'his-9',
          actorId: 'an',
          actorName: 'An',
          action: 'Tạo công việc mới và giao cho Bình',
          timestamp: getRelativeIsoString(-1, 11, 40, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-1, 11, 40, baseDate),
      updatedAt: getRelativeIsoString(-1, 11, 45, baseDate),
      completedAt: null,
    },
    {
      id: 'task-108',
      teamId: DEFAULT_TEAM_ID,
      title: 'Cập nhật bảng giá mới lên trang giới thiệu sản phẩm',
      description: 'Đã thay đổi mức giá gói Team 3 người và kiểm tra hiển thị trên điện thoại.',
      status: 'done',
      priority: 'normal',
      createdById: 'binh',
      assigneeIds: ['binh'],
      dueDate: today,
      category: 'Kỹ thuật',
      attachments: [
        {
          id: 'att-9',
          name: 'Bang-gia-Team-3-nguoi.png',
          sizeLabel: '310 KB',
          uploadedById: 'binh',
          createdAt: getRelativeIsoString(0, 8, 48, baseDate),
        },
      ],
      attachmentsCount: 1,
      comments: [],
      history: [
        {
          id: 'his-10',
          actorId: 'binh',
          actorName: 'Bình',
          action: 'Chuyển trạng thái từ Đang làm sang Hoàn thành',
          changes: [
            {
              field: 'status',
              fieldLabel: 'Trạng thái',
              oldValue: 'Đang làm',
              newValue: 'Hoàn thành',
            },
          ],
          timestamp: getRelativeIsoString(0, 8, 50, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-1, 15, 0, baseDate),
      updatedAt: getRelativeIsoString(0, 8, 50, baseDate),
      completedAt: getRelativeIsoString(0, 8, 50, baseDate),
    },
    {
      id: 'task-109',
      teamId: DEFAULT_TEAM_ID,
      title: 'Chốt lịch họp tuần với khách hàng Tân Phát',
      description: 'Đã thống nhất khung giờ 14:00 thứ Năm qua Google Meet và gửi lịch mời.',
      status: 'done',
      priority: 'low',
      createdById: 'an',
      assigneeIds: ['an'],
      dueDate: today,
      category: 'Khách hàng',
      attachments: [],
      attachmentsCount: 0,
      comments: [],
      history: [
        {
          id: 'his-11',
          actorId: 'an',
          actorName: 'An',
          action: 'Hoàn thành công việc',
          changes: [
            {
              field: 'status',
              fieldLabel: 'Trạng thái',
              oldValue: 'Đang làm',
              newValue: 'Hoàn thành',
            },
          ],
          timestamp: getRelativeIsoString(0, 8, 15, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(-1, 17, 30, baseDate),
      updatedAt: getRelativeIsoString(0, 8, 15, baseDate),
      completedAt: getRelativeIsoString(0, 8, 15, baseDate),
    },
    {
      id: 'task-110',
      teamId: DEFAULT_TEAM_ID,
      title: 'Kiểm tra quyền truy cập tài khoản dùng thử cho đối tác mới',
      description: 'Xác nhận email đăng nhập và cấp quyền xem bảng mẫu trước buổi demo.',
      status: 'todo',
      priority: 'high',
      createdById: 'chi',
      assigneeIds: [], // Chưa phân công, ưu tiên cao
      dueDate: today,
      category: 'Khách hàng',
      attachments: [],
      attachmentsCount: 0,
      comments: [],
      history: [
        {
          id: 'his-12',
          actorId: 'chi',
          actorName: 'Chi',
          action: 'Tạo công việc mới (chưa phân công)',
          timestamp: getRelativeIsoString(0, 8, 5, baseDate),
        },
      ],
      createdAt: getRelativeIsoString(0, 8, 5, baseDate),
      updatedAt: getRelativeIsoString(0, 8, 5, baseDate),
      completedAt: null,
    },
  ];
}
