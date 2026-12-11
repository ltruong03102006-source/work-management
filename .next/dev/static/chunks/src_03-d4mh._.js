(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/mockTasks.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createInitialMockTasks",
    ()=>createInitialMockTasks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dateUtils.ts [app-client] (ecmascript)");
;
;
function createInitialMockTasks(baseDate = new Date()) {
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(0, baseDate);
    const tomorrow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(1, baseDate);
    const inTwoDays = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(2, baseDate);
    const inThreeDays = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(3, baseDate);
    const yesterday = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(-1, baseDate);
    const twoDaysAgo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(-2, baseDate);
    return [
        {
            id: 'task-101',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Gửi báo giá gói triển khai tháng 12 cho khách Minh Khang',
            description: 'Hoàn thiện bảng chi phí 2 phương án cơ bản và nâng cao kèm lịch triển khai 2 tuần.',
            status: 'in_progress',
            priority: 'high',
            createdById: 'an',
            assigneeIds: [
                'an',
                'chi'
            ],
            dueDate: today,
            category: 'Khách hàng',
            attachments: [
                {
                    id: 'att-1',
                    name: 'Bao-gia-Minh-Khang-v2.pdf',
                    sizeLabel: '420 KB',
                    uploadedById: 'an',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 10, 20, baseDate)
                },
                {
                    id: 'att-2',
                    name: 'Slide-goi-nang-cao.pdf',
                    sizeLabel: '1.8 MB',
                    uploadedById: 'chi',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 16, 18, baseDate)
                }
            ],
            attachmentsCount: 2,
            comments: [
                {
                    id: 'cmt-1',
                    authorId: 'chi',
                    authorName: 'Chi',
                    content: 'Mình đã cập nhật slide giới thiệu gói nâng cao trong file đính kèm.',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 16, 20, baseDate)
                },
                {
                    id: 'cmt-2',
                    authorId: 'an',
                    authorName: 'An',
                    content: 'Đã nhận, mình đang rà lại đơn giá trước khi gửi khách trưa nay.',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 30, baseDate)
                }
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
                            newValue: 'Đang làm'
                        }
                    ],
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 25, baseDate)
                },
                {
                    id: 'his-1',
                    actorId: 'an',
                    actorName: 'An',
                    action: 'Tạo công việc mới',
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 10, 15, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 10, 15, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 30, baseDate),
            completedAt: null
        },
        {
            id: 'task-102',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Kiểm tra lại webhook đồng bộ đơn hàng từ Redai',
            description: 'Đối chiếu payload khi khách đặt đơn mới và xử lý trường hợp thiếu số điện thoại.',
            status: 'in_progress',
            priority: 'high',
            createdById: 'an',
            assigneeIds: [
                'binh'
            ],
            dueDate: yesterday,
            category: 'Kỹ thuật',
            attachments: [
                {
                    id: 'att-3',
                    name: 'webhook-payload-error.json',
                    sizeLabel: '14 KB',
                    uploadedById: 'binh',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 9, 12, baseDate)
                }
            ],
            attachmentsCount: 1,
            comments: [
                {
                    id: 'cmt-3',
                    authorId: 'binh',
                    authorName: 'Bình',
                    content: 'Đã tái hiện được lỗi khi đơn thiếu SĐT, đang viết bản vá.',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 45, baseDate)
                }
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
                            newValue: 'Đang làm'
                        }
                    ],
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 9, 10, baseDate)
                },
                {
                    id: 'his-3',
                    actorId: 'an',
                    actorName: 'An',
                    action: 'Giao việc cho Bình · Mức ưu tiên Cao',
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 14, 0, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 14, 0, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 45, baseDate),
            completedAt: null
        },
        {
            id: 'task-103',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Chờ chị Hương (Kế toán) duyệt ngân sách quảng cáo tuần này',
            description: 'Đã gửi bảng dự trù 12 triệu cho chiến dịch cuối năm qua email và nhóm chat.',
            status: 'waiting',
            priority: 'high',
            createdById: 'chi',
            assigneeIds: [
                'chi'
            ],
            dueDate: today,
            category: 'Vận hành',
            waitingNote: 'Chờ chị Hương (Kế toán) phản hồi duyệt ngân sách',
            attachments: [
                {
                    id: 'att-4',
                    name: 'Du-tru-ngan-sach-T12.xlsx',
                    sizeLabel: '86 KB',
                    uploadedById: 'chi',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 17, 2, baseDate)
                }
            ],
            attachmentsCount: 1,
            comments: [
                {
                    id: 'cmt-4',
                    authorId: 'chi',
                    authorName: 'Chi',
                    content: 'Đã nhắn nhắc nhẹ lúc 8h30 sáng nay.',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 35, baseDate)
                }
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
                            newValue: 'Đang chờ'
                        },
                        {
                            field: 'waitingNote',
                            fieldLabel: 'Ghi chú chờ',
                            oldValue: null,
                            newValue: 'Chờ chị Hương (Kế toán) phản hồi duyệt ngân sách'
                        }
                    ],
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 17, 5, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 11, 0, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 35, baseDate),
            completedAt: null
        },
        {
            id: 'task-104',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Thiết kế 3 mẫu banner thông báo lịch nghỉ Tết Dương lịch',
            description: 'Kích thước cho Facebook, Zalo OA và banner đầu trang web theo bộ nhận diện mới.',
            status: 'waiting',
            priority: 'normal',
            createdById: 'chi',
            assigneeIds: [
                'chi'
            ],
            dueDate: twoDaysAgo,
            category: 'Thiết kế',
            waitingNote: 'Chờ An chốt nội dung ngày nghỉ chính thức của công ty',
            attachments: [
                {
                    id: 'att-5',
                    name: 'Banner-FB-1200x628.png',
                    sizeLabel: '610 KB',
                    uploadedById: 'chi',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 15, 35, baseDate)
                },
                {
                    id: 'att-6',
                    name: 'Banner-Zalo-OA.png',
                    sizeLabel: '540 KB',
                    uploadedById: 'chi',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 15, 36, baseDate)
                },
                {
                    id: 'att-7',
                    name: 'Banner-Web-Hero.png',
                    sizeLabel: '790 KB',
                    uploadedById: 'chi',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 15, 38, baseDate)
                }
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
                            newValue: 'Đang chờ'
                        },
                        {
                            field: 'waitingNote',
                            fieldLabel: 'Ghi chú chờ',
                            oldValue: null,
                            newValue: 'Chờ An chốt nội dung ngày nghỉ chính thức của công ty'
                        }
                    ],
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 15, 40, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-4, 9, 30, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-2, 15, 40, baseDate),
            completedAt: null
        },
        {
            id: 'task-105',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Tổng hợp danh sách khách hàng chưa gia hạn trong tháng 12',
            description: 'Lọc các tài khoản sắp hết hạn trong 14 ngày tới để cả nhóm chia nhau gọi nhắc.',
            status: 'todo',
            priority: 'normal',
            createdById: 'an',
            assigneeIds: [],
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
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 10, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 10, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 10, baseDate),
            completedAt: null
        },
        {
            id: 'task-106',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Dọn dẹp lại thư mục tài liệu hướng dẫn nội bộ trên Drive',
            description: 'Gom các file quy trình giao việc cũ vào mục Lưu trữ để thành viên mới dễ tìm.',
            status: 'todo',
            priority: 'low',
            createdById: 'chi',
            assigneeIds: [
                'chi'
            ],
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
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 14, 20, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 14, 20, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 14, 20, baseDate),
            completedAt: null
        },
        {
            id: 'task-107',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Viết hướng dẫn nhanh 1 trang cho tính năng xuất báo cáo CSV',
            description: 'Kèm 2 ảnh minh họa các bước bấm xuất file và mở bằng Excel không lỗi font.',
            status: 'todo',
            priority: 'normal',
            createdById: 'an',
            assigneeIds: [
                'binh'
            ],
            dueDate: inTwoDays,
            category: 'Nội dung',
            attachments: [
                {
                    id: 'att-8',
                    name: 'Huong-dan-xuat-CSV-nhap.docx',
                    sizeLabel: '128 KB',
                    uploadedById: 'an',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 11, 41, baseDate)
                }
            ],
            attachmentsCount: 1,
            comments: [
                {
                    id: 'cmt-5',
                    authorId: 'an',
                    authorName: 'An',
                    content: 'Nhớ thêm lưu ý chọn UTF-8 cho các bạn bên vận hành nhé Bình.',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 11, 45, baseDate)
                }
            ],
            history: [
                {
                    id: 'his-9',
                    actorId: 'an',
                    actorName: 'An',
                    action: 'Tạo công việc mới và giao cho Bình',
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 11, 40, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 11, 40, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 11, 45, baseDate),
            completedAt: null
        },
        {
            id: 'task-108',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Cập nhật bảng giá mới lên trang giới thiệu sản phẩm',
            description: 'Đã thay đổi mức giá gói Team 3 người và kiểm tra hiển thị trên điện thoại.',
            status: 'done',
            priority: 'normal',
            createdById: 'binh',
            assigneeIds: [
                'binh'
            ],
            dueDate: today,
            category: 'Kỹ thuật',
            attachments: [
                {
                    id: 'att-9',
                    name: 'Bang-gia-Team-3-nguoi.png',
                    sizeLabel: '310 KB',
                    uploadedById: 'binh',
                    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 48, baseDate)
                }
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
                            newValue: 'Hoàn thành'
                        }
                    ],
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 50, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 15, 0, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 50, baseDate),
            completedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 50, baseDate)
        },
        {
            id: 'task-109',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Chốt lịch họp tuần với khách hàng Tân Phát',
            description: 'Đã thống nhất khung giờ 14:00 thứ Năm qua Google Meet và gửi lịch mời.',
            status: 'done',
            priority: 'low',
            createdById: 'an',
            assigneeIds: [
                'an'
            ],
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
                            newValue: 'Hoàn thành'
                        }
                    ],
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 15, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(-1, 17, 30, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 15, baseDate),
            completedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 15, baseDate)
        },
        {
            id: 'task-110',
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            title: 'Kiểm tra quyền truy cập tài khoản dùng thử cho đối tác mới',
            description: 'Xác nhận email đăng nhập và cấp quyền xem bảng mẫu trước buổi demo.',
            status: 'todo',
            priority: 'high',
            createdById: 'chi',
            assigneeIds: [],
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
                    timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 5, baseDate)
                }
            ],
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 5, baseDate),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRelativeIsoString"])(0, 8, 5, baseDate),
            completedAt: null
        }
    ];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/teamData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "APP_NAME",
    ()=>APP_NAME,
    "CATEGORY_BADGE_MAP",
    ()=>CATEGORY_BADGE_MAP,
    "DEFAULT_TEAM",
    ()=>DEFAULT_TEAM,
    "DEFAULT_TEAM_ID",
    ()=>DEFAULT_TEAM_ID,
    "MEMBER_MAP",
    ()=>MEMBER_MAP,
    "PRIORITY_META",
    ()=>PRIORITY_META,
    "STATUS_COLUMNS",
    ()=>STATUS_COLUMNS,
    "STATUS_LABELS",
    ()=>STATUS_LABELS,
    "TASK_CATEGORIES",
    ()=>TASK_CATEGORIES,
    "TEAM_MEMBERS",
    ()=>TEAM_MEMBERS,
    "TEAM_NAME",
    ()=>TEAM_NAME,
    "isValidTeamMember",
    ()=>isValidTeamMember
]);
const DEFAULT_TEAM_ID = 'team-san-pham';
const TEAM_NAME = 'Team Sản phẩm';
const APP_NAME = 'Redai';
const DEFAULT_TEAM = {
    id: DEFAULT_TEAM_ID,
    name: TEAM_NAME,
    memberIds: [
        'an',
        'binh',
        'chi'
    ]
};
const TEAM_MEMBERS = [
    {
        id: 'an',
        teamId: DEFAULT_TEAM_ID,
        name: 'An',
        fullName: 'Nguyễn Minh An',
        role: 'Trưởng nhóm & Sản phẩm',
        initials: 'AN',
        avatarBg: 'bg-indigo-600',
        avatarText: 'text-white',
        ringColor: 'ring-indigo-300',
        isActive: true,
        leftAt: null
    },
    {
        id: 'binh',
        teamId: DEFAULT_TEAM_ID,
        name: 'Bình',
        fullName: 'Trần Quốc Bình',
        role: 'Kỹ thuật & Tích hợp',
        initials: 'BÌ',
        avatarBg: 'bg-emerald-600',
        avatarText: 'text-white',
        ringColor: 'ring-emerald-300',
        isActive: true,
        leftAt: null
    },
    {
        id: 'chi',
        teamId: DEFAULT_TEAM_ID,
        name: 'Chi',
        fullName: 'Lê Thảo Chi',
        role: 'Thiết kế & Vận hành',
        initials: 'CH',
        avatarBg: 'bg-amber-500',
        avatarText: 'text-white',
        ringColor: 'ring-amber-300',
        isActive: true,
        leftAt: null
    }
];
const MEMBER_MAP = TEAM_MEMBERS.reduce(_c = (acc, member)=>{
    acc[member.id] = member;
    return acc;
}, {});
_c1 = MEMBER_MAP;
function isValidTeamMember(memberId, teamId = DEFAULT_TEAM_ID) {
    if (!memberId) return false;
    const member = MEMBER_MAP[memberId];
    return Boolean(member && member.teamId === teamId);
}
const STATUS_COLUMNS = [
    {
        id: 'todo',
        label: 'Cần làm',
        shortDesc: 'Việc mới lên kế hoạch, sẵn sàng bắt đầu',
        dotClass: 'bg-slate-400',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
        headerBgClass: 'bg-slate-50/90 border-slate-200/80',
        dropRingClass: 'ring-2 ring-slate-400 bg-slate-50/80'
    },
    {
        id: 'in_progress',
        label: 'Đang làm',
        shortDesc: 'Đang được thực hiện trong ngày',
        dotClass: 'bg-blue-500',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
        headerBgClass: 'bg-blue-50/70 border-blue-200/70',
        dropRingClass: 'ring-2 ring-blue-400 bg-blue-50/50'
    },
    {
        id: 'waiting',
        label: 'Đang chờ',
        shortDesc: 'Chờ phản hồi, duyệt hoặc đầu vào bên ngoài',
        dotClass: 'bg-amber-500',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        headerBgClass: 'bg-amber-50/80 border-amber-200/80',
        dropRingClass: 'ring-2 ring-amber-400 bg-amber-50/50'
    },
    {
        id: 'done',
        label: 'Hoàn thành',
        shortDesc: 'Đã xong và nghiệm thu',
        dotClass: 'bg-emerald-500',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        headerBgClass: 'bg-emerald-50/70 border-emerald-200/70',
        dropRingClass: 'ring-2 ring-emerald-400 bg-emerald-50/50'
    }
];
const STATUS_LABELS = {
    todo: 'Cần làm',
    in_progress: 'Đang làm',
    waiting: 'Đang chờ',
    done: 'Hoàn thành'
};
const PRIORITY_META = {
    high: {
        label: 'Cao',
        badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
        dotClass: 'bg-rose-500'
    },
    normal: {
        label: 'Bình thường',
        badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
        dotClass: 'bg-sky-500'
    },
    low: {
        label: 'Thấp',
        badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
        dotClass: 'bg-slate-400'
    }
};
const TASK_CATEGORIES = [
    'Khách hàng',
    'Kỹ thuật',
    'Thiết kế',
    'Vận hành',
    'Nội dung'
];
const CATEGORY_BADGE_MAP = {
    'Khách hàng': 'bg-violet-50 text-violet-700 border-violet-200',
    'Kỹ thuật': 'bg-cyan-50 text-cyan-700 border-cyan-200',
    'Thiết kế': 'bg-pink-50 text-pink-700 border-pink-200',
    'Vận hành': 'bg-orange-50 text-orange-700 border-orange-200',
    'Nội dung': 'bg-teal-50 text-teal-700 border-teal-200'
};
var _c, _c1;
__turbopack_context__.k.register(_c, "MEMBER_MAP$TEAM_MEMBERS.reduce");
__turbopack_context__.k.register(_c1, "MEMBER_MAP");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/dashboardMetrics.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildCompletionTrendData",
    ()=>buildCompletionTrendData,
    "buildMemberCompletionDailyData",
    ()=>buildMemberCompletionDailyData,
    "buildMemberWorkloadData",
    ()=>buildMemberWorkloadData,
    "buildStatusBreakdown",
    ()=>buildStatusBreakdown,
    "buildStatusByMemberData",
    ()=>buildStatusByMemberData,
    "buildUpcomingDeadlinesData",
    ()=>buildUpcomingDeadlinesData,
    "computeDashboardKpis",
    ()=>computeDashboardKpis,
    "filterTasksByMemberSelection",
    ()=>filterTasksByMemberSelection,
    "getHoChiMinhDateString",
    ()=>getHoChiMinhDateString,
    "isDateKeyInRange",
    ()=>isDateKeyInRange,
    "resolveDateRangeBounds",
    ()=>resolveDateRangeBounds,
    "toLocalDateKey",
    ()=>toLocalDateKey
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dateUtils.ts [app-client] (ecmascript)");
;
const HCM_DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
});
function getHoChiMinhDateString(offsetDays = 0, baseDate = new Date()) {
    const baseStr = HCM_DATE_FORMATTER.format(baseDate);
    if (offsetDays === 0) return baseStr;
    const [y, m, d] = baseStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
    return dt.toISOString().slice(0, 10);
}
function resolveDateRangeBounds(preset, customStart, customEnd, baseDate = new Date()) {
    const today = getHoChiMinhDateString(0, baseDate);
    if (preset === '7d') {
        const startDate = getHoChiMinhDateString(-6, baseDate);
        return {
            startDate,
            endDate: today,
            label: `7 ngày (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(startDate)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(today)})`
        };
    }
    if (preset === '30d') {
        const startDate = getHoChiMinhDateString(-29, baseDate);
        return {
            startDate,
            endDate: today,
            label: `30 ngày (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(startDate)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(today)})`
        };
    }
    if (preset === 'this_month') {
        const startDate = `${today.slice(0, 7)}-01`;
        return {
            startDate,
            endDate: today,
            label: `Tháng này (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(startDate)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(today)})`
        };
    }
    if (preset === 'this_year') {
        const startDate = `${today.slice(0, 4)}-01-01`;
        return {
            startDate,
            endDate: today,
            label: `Năm nay (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(startDate)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(today)})`
        };
    }
    // custom
    const startDate = customStart || getHoChiMinhDateString(-6, baseDate);
    const endDate = customEnd || today;
    const [normalizedStart, normalizedEnd] = startDate <= endDate ? [
        startDate,
        endDate
    ] : [
        endDate,
        startDate
    ];
    return {
        startDate: normalizedStart,
        endDate: normalizedEnd,
        label: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(normalizedStart)} – ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(normalizedEnd)}`
    };
}
function toLocalDateKey(isoStr) {
    if (!isoStr) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(isoStr)) return isoStr;
    const date = new Date(isoStr);
    if (Number.isNaN(date.getTime())) return null;
    return HCM_DATE_FORMATTER.format(date);
}
function isDateKeyInRange(dateKey, bounds) {
    if (!dateKey) return false;
    return dateKey >= bounds.startDate && dateKey <= bounds.endDate;
}
function filterTasksByMemberSelection(tasks, memberFilter) {
    if (memberFilter === 'all') return tasks;
    if (memberFilter === 'unassigned') {
        return tasks.filter((task)=>task.assigneeIds.length === 0);
    }
    return tasks.filter((task)=>task.assigneeIds.includes(memberFilter));
}
function computeDashboardKpis(tasks, bounds, todayStr = getHoChiMinhDateString()) {
    let openCount = 0;
    let inProgressCount = 0;
    let completedInRange = 0;
    let dueTodayCount = 0;
    let overdueCount = 0;
    let waitingCount = 0;
    let unassignedCount = 0;
    for (const task of tasks){
        const isDone = task.status === 'done';
        if (!isDone) {
            openCount += 1;
            if (task.assigneeIds.length === 0) unassignedCount += 1;
        }
        if (task.status === 'in_progress') inProgressCount += 1;
        if (task.status === 'waiting') waitingCount += 1;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isDueToday"])(task, todayStr)) dueTodayCount += 1;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isOverdue"])(task, todayStr)) overdueCount += 1;
        if (isDone) {
            const completedKey = toLocalDateKey(task.completedAt);
            if (isDateKeyInRange(completedKey, bounds)) {
                completedInRange += 1;
            }
        }
    }
    return {
        openCount,
        inProgressCount,
        completedInRange,
        dueTodayCount,
        overdueCount,
        waitingCount,
        unassignedCount
    };
}
function buildStatusByMemberData(tasks, activeMembers, memberFilter, bounds) {
    const targetMembers = memberFilter === 'all' ? activeMembers : memberFilter === 'unassigned' ? [] : activeMembers.filter((m)=>m.id === memberFilter);
    const rows = targetMembers.map((member)=>{
        const memberTasks = tasks.filter((t)=>t.assigneeIds.includes(member.id));
        const todo = memberTasks.filter((t)=>t.status === 'todo').length;
        const in_progress = memberTasks.filter((t)=>t.status === 'in_progress').length;
        const waiting = memberTasks.filter((t)=>t.status === 'waiting').length;
        const done = memberTasks.filter((t)=>t.status === 'done' && isDateKeyInRange(toLocalDateKey(t.completedAt), bounds)).length;
        return {
            key: member.id,
            memberId: member.id,
            name: member.name,
            todo,
            in_progress,
            waiting,
            done,
            openTotal: todo + in_progress + waiting
        };
    });
    const unassignedTasks = tasks.filter((t)=>t.assigneeIds.length === 0);
    if (memberFilter === 'unassigned' || memberFilter === 'all' && unassignedTasks.length > 0) {
        const todo = unassignedTasks.filter((t)=>t.status === 'todo').length;
        const in_progress = unassignedTasks.filter((t)=>t.status === 'in_progress').length;
        const waiting = unassignedTasks.filter((t)=>t.status === 'waiting').length;
        const done = unassignedTasks.filter((t)=>t.status === 'done' && isDateKeyInRange(toLocalDateKey(t.completedAt), bounds)).length;
        rows.push({
            key: 'unassigned',
            memberId: 'unassigned',
            name: 'Chưa giao',
            todo,
            in_progress,
            waiting,
            done,
            openTotal: todo + in_progress + waiting
        });
    }
    return rows;
}
function getMondayKey(dateKey) {
    const [y, m, d] = dateKey.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const day = dt.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    dt.setDate(dt.getDate() + diffToMonday);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(0, dt);
}
function countRangeDays(bounds) {
    const [sy, sm, sd] = bounds.startDate.split('-').map(Number);
    const [ey, em, ed] = bounds.endDate.split('-').map(Number);
    const start = new Date(sy, sm - 1, sd);
    const end = new Date(ey, em - 1, ed);
    return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}
function buildStatusBreakdown(tasks) {
    let todo = 0;
    let in_progress = 0;
    let waiting = 0;
    let done = 0;
    let unassigned = 0;
    for (const task of tasks){
        if (task.status === 'todo') todo += 1;
        else if (task.status === 'in_progress') in_progress += 1;
        else if (task.status === 'waiting') waiting += 1;
        else if (task.status === 'done') done += 1;
        if (task.status !== 'done' && task.assigneeIds.length === 0) {
            unassigned += 1;
        }
    }
    return {
        todo,
        in_progress,
        waiting,
        done,
        unassigned
    };
}
function buildCompletionTrendData(tasks, bounds) {
    const totalDays = countRangeDays(bounds);
    const granularity = totalDays > 45 ? 'week' : 'day';
    const buckets = new Map();
    const pushTask = (dateKey, field, task)=>{
        if (!isDateKeyInRange(dateKey, bounds) || !dateKey) return;
        const bucketKey = granularity === 'week' ? getMondayKey(dateKey) : dateKey;
        const prev = buckets.get(bucketKey) ?? {
            completedTasks: [],
            createdTasks: []
        };
        prev[field].push(task);
        buckets.set(bucketKey, prev);
    };
    for (const task of tasks){
        pushTask(toLocalDateKey(task.createdAt), 'createdTasks', task);
        if (task.status === 'done') {
            pushTask(toLocalDateKey(task.completedAt), 'completedTasks', task);
        }
    }
    const points = Array.from(buckets.entries()).sort(([a], [b])=>a.localeCompare(b)).map(([bucketKey, entry])=>{
        const ddMm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(bucketKey).slice(0, 5);
        return {
            bucketKey,
            label: granularity === 'week' ? `Tuần ${ddMm}` : ddMm,
            completed: entry.completedTasks.length,
            created: entry.createdTasks.length,
            completedTasks: entry.completedTasks,
            createdTasks: entry.createdTasks
        };
    });
    return {
        points,
        granularity
    };
}
function buildMemberWorkloadData(tasks, activeMembers, memberFilter, todayStr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])()) {
    const targetMembers = memberFilter === 'all' ? activeMembers : memberFilter === 'unassigned' ? [] : activeMembers.filter((m)=>m.id === memberFilter);
    const rows = targetMembers.map((member)=>{
        const openTasks = tasks.filter((t)=>t.status !== 'done' && t.assigneeIds.includes(member.id));
        let overdue = 0;
        let onTrack = 0;
        for (const task of openTasks){
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isOverdue"])(task, todayStr)) overdue += 1;
            else onTrack += 1;
        }
        return {
            memberId: member.id,
            name: member.name,
            onTrack,
            overdue,
            totalOpen: openTasks.length
        };
    });
    const unassignedOpenCount = tasks.filter((t)=>t.status !== 'done' && t.assigneeIds.length === 0).length;
    return {
        rows,
        unassignedOpenCount
    };
}
function buildUpcomingDeadlinesData(tasks, horizonDays, baseDate = new Date()) {
    const todayStr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(0, baseDate);
    const horizonEndStr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalDateString"])(horizonDays - 1, baseDate);
    const overdueTasks = [];
    const byDate = new Map();
    for (const task of tasks){
        if (task.status === 'done' || !task.dueDate) continue;
        if (task.dueDate < todayStr) {
            overdueTasks.push(task);
        } else if (task.dueDate >= todayStr && task.dueDate <= horizonEndStr) {
            const list = byDate.get(task.dueDate) ?? [];
            list.push(task);
            byDate.set(task.dueDate, list);
        }
    }
    const bars = [];
    if (overdueTasks.length > 0) {
        bars.push({
            key: 'overdue',
            dateStr: null,
            label: 'Quá hạn',
            count: overdueTasks.length,
            kind: 'overdue',
            titles: overdueTasks.map((t)=>t.title)
        });
    }
    const sortedDates = Array.from(byDate.keys()).sort((a, b)=>a.localeCompare(b));
    for (const dateStr of sortedDates){
        const list = byDate.get(dateStr) ?? [];
        const ddMm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(dateStr).slice(0, 5);
        const kind = dateStr === todayStr ? 'today' : list.length >= 2 ? 'busy' : 'normal';
        bars.push({
            key: dateStr,
            dateStr,
            label: dateStr === todayStr ? `Hôm nay (${ddMm})` : ddMm,
            count: list.length,
            kind,
            titles: list.map((t)=>t.title)
        });
    }
    return bars;
}
function buildMemberCompletionDailyData(tasks, activeMembers, bounds) {
    const byDate = new Map();
    for (const task of tasks){
        if (task.status !== 'done') continue;
        const dateKey = toLocalDateKey(task.completedAt);
        if (!dateKey || !isDateKeyInRange(dateKey, bounds)) continue;
        let entry = byDate.get(dateKey);
        if (!entry) {
            entry = {
                teamTotal: 0,
                titles: [],
                memberCounts: {},
                titlesByMember: {}
            };
            for (const m of activeMembers){
                entry.memberCounts[m.id] = 0;
                entry.titlesByMember[m.id] = [];
            }
            byDate.set(dateKey, entry);
        }
        entry.teamTotal += 1;
        entry.titles.push(task.title);
        for (const m of activeMembers){
            if (task.assigneeIds.includes(m.id)) {
                entry.memberCounts[m.id] = (entry.memberCounts[m.id] ?? 0) + 1;
                if (!entry.titlesByMember[m.id]) entry.titlesByMember[m.id] = [];
                entry.titlesByMember[m.id].push(task.title);
            }
        }
    }
    return Array.from(byDate.entries()).sort(([a], [b])=>a.localeCompare(b)).map(([dateKey, entry])=>{
        const datum = {
            dateKey,
            label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(dateKey).slice(0, 5),
            teamTotal: entry.teamTotal,
            titles: entry.titles,
            titlesByMember: entry.titlesByMember
        };
        for (const m of activeMembers){
            datum[`member_${m.id}`] = entry.memberCounts[m.id] ?? 0;
        }
        return datum;
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/dateUtils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HO_CHI_MINH_TIMEZONE",
    ()=>HO_CHI_MINH_TIMEZONE,
    "formatDateTimeVi",
    ()=>formatDateTimeVi,
    "formatDateVi",
    ()=>formatDateVi,
    "formatFullDateVi",
    ()=>formatFullDateVi,
    "formatHeaderDateVi",
    ()=>formatHeaderDateVi,
    "formatShortDateVi",
    ()=>formatShortDateVi,
    "formatTimeHoChiMinh",
    ()=>formatTimeHoChiMinh,
    "getHoChiMinhCurrentYear",
    ()=>getHoChiMinhCurrentYear,
    "getHoChiMinhTodayString",
    ()=>getHoChiMinhTodayString,
    "getLocalDateString",
    ()=>getLocalDateString,
    "getRelativeIsoString",
    ()=>getRelativeIsoString,
    "isCompletedToday",
    ()=>isCompletedToday,
    "isDueToday",
    ()=>isDueToday,
    "isOverdue",
    ()=>isOverdue,
    "toHoChiMinhDateKey",
    ()=>toHoChiMinhDateKey
]);
const HO_CHI_MINH_TIMEZONE = 'Asia/Ho_Chi_Minh';
const HCM_DATE_PARTS_FORMATTER = new Intl.DateTimeFormat('en-CA', {
    timeZone: HO_CHI_MINH_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
});
const HCM_TIME_PARTS_FORMATTER = new Intl.DateTimeFormat('en-GB', {
    timeZone: HO_CHI_MINH_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    hourCycle: 'h23'
});
const WEEKDAYS_VI = [
    'Chủ Nhật',
    'Thứ Hai',
    'Thứ Ba',
    'Thứ Tư',
    'Thứ Năm',
    'Thứ Sáu',
    'Thứ Bảy'
];
function extractDatePartsHcm(date) {
    const parts = HCM_DATE_PARTS_FORMATTER.formatToParts(date);
    const year = parts.find((p)=>p.type === 'year')?.value ?? '1970';
    const month = parts.find((p)=>p.type === 'month')?.value ?? '01';
    const day = parts.find((p)=>p.type === 'day')?.value ?? '01';
    return {
        year,
        month,
        day
    };
}
function toHoChiMinhDateKey(input) {
    if (!input) return null;
    const date = input instanceof Date ? input : new Date(input);
    if (Number.isNaN(date.getTime())) return null;
    const { year, month, day } = extractDatePartsHcm(date);
    return `${year}-${month}-${day}`;
}
function getHoChiMinhTodayString(offsetDays = 0, baseDate = new Date()) {
    const todayKey = toHoChiMinhDateKey(baseDate);
    if (!todayKey) return '1970-01-01';
    if (offsetDays === 0) return todayKey;
    const [y, m, d] = todayKey.split('-').map(Number);
    const shifted = new Date(Date.UTC(y, m - 1, d + offsetDays));
    const yy = shifted.getUTCFullYear();
    const mm = String(shifted.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(shifted.getUTCDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
}
function getHoChiMinhCurrentYear(baseDate = new Date()) {
    const { year } = extractDatePartsHcm(baseDate);
    return Number(year);
}
function getLocalDateString(offsetDays = 0, baseDate = new Date()) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + offsetDays);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
function getRelativeIsoString(offsetDays = 0, hour = 9, minute = 0, baseDate = new Date()) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + offsetDays);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
}
function formatDateVi(dateStr) {
    if (!dateStr) return 'Chưa đặt hạn';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const [year, month, day] = parts;
    return `${day}/${month}/${year}`;
}
function formatShortDateVi(dateKey) {
    const parts = dateKey.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return dateKey;
    const [year, month, day] = parts;
    return `${day} tháng ${month}, ${year}`;
}
function formatFullDateVi(dateKey) {
    const parts = dateKey.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return dateKey;
    const [year, month, day] = parts;
    const utcDate = new Date(Date.UTC(year, month - 1, day));
    const weekday = WEEKDAYS_VI[utcDate.getUTCDay()];
    return `${weekday}, ${day} tháng ${month}, ${year}`;
}
function formatTimeHoChiMinh(isoStr) {
    const date = new Date(isoStr);
    if (Number.isNaN(date.getTime())) return '';
    const parts = HCM_TIME_PARTS_FORMATTER.formatToParts(date);
    const hh = parts.find((p)=>p.type === 'hour')?.value ?? '00';
    const mm = parts.find((p)=>p.type === 'minute')?.value ?? '00';
    return `${hh}:${mm}`;
}
function formatDateTimeVi(isoStr) {
    const dateKey = toHoChiMinhDateKey(isoStr);
    const timeStr = formatTimeHoChiMinh(isoStr);
    if (!dateKey || !timeStr) return isoStr;
    return `${timeStr} · ${formatDateVi(dateKey)}`;
}
function formatHeaderDateVi(date = new Date()) {
    const dateKey = toHoChiMinhDateKey(date);
    if (!dateKey) return '';
    const [year, month, day] = dateKey.split('-').map(Number);
    const utcDate = new Date(Date.UTC(year, month - 1, day));
    const weekday = WEEKDAYS_VI[utcDate.getUTCDay()];
    return `${weekday}, ${formatDateVi(dateKey)}`;
}
function isDueToday(task, todayStr = getHoChiMinhTodayString()) {
    if (!task.dueDate || task.status === 'done') return false;
    return task.dueDate === todayStr;
}
function isOverdue(task, todayStr = getHoChiMinhTodayString()) {
    if (!task.dueDate || task.status === 'done') return false;
    return task.dueDate < todayStr;
}
function isCompletedToday(task, todayStr = getHoChiMinhTodayString()) {
    if (task.status !== 'done' || !task.completedAt) return false;
    const completedDateKey = toHoChiMinhDateKey(task.completedAt);
    if (!completedDateKey) return false;
    return completedDateKey === todayStr;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/teamActivityMetrics.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildTeamActivitySummary",
    ()=>buildTeamActivitySummary,
    "getAvailableActivityYears",
    ()=>getAvailableActivityYears,
    "getHeatmapLevel",
    ()=>getHeatmapLevel,
    "resolveTaskCompleter",
    ()=>resolveTaskCompleter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dateUtils.ts [app-client] (ecmascript)");
;
;
function getHeatmapLevel(count) {
    if (count <= 0) return 0;
    if (count === 1) return 1;
    if (count === 2) return 2;
    if (count === 3) return 3;
    return 4;
}
function isCompletionHistoryEntry(entry) {
    if (Array.isArray(entry.changes)) {
        const movedToDone = entry.changes.some((change)=>change.field === 'status' && (change.newValue === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_LABELS"].done || change.newValue === 'Hoàn thành' || change.newValue === 'done'));
        if (movedToDone) return true;
    }
    return /(sang\s+Hoàn thành|Hoàn thành công việc)/i.test(entry.action || '');
}
function formatMemberLabel(memberId, membersById, fallbackName) {
    const member = membersById.get(memberId);
    if (!member) return fallbackName || memberId;
    return member.isActive ? member.name : `${member.name} (đã rời)`;
}
function resolveTaskCompleter(task, membersById) {
    const completionEntries = (task.history ?? []).filter((entry)=>Boolean(entry.actorId) && isCompletionHistoryEntry(entry));
    const completedMs = task.completedAt ? new Date(task.completedAt).getTime() : NaN;
    let bestEntry = null;
    if (completionEntries.length > 0) {
        bestEntry = [
            ...completionEntries
        ].sort((a, b)=>{
            const aMs = new Date(a.timestamp).getTime();
            const bMs = new Date(b.timestamp).getTime();
            if (Number.isFinite(completedMs) && Number.isFinite(aMs) && Number.isFinite(bMs)) {
                const aDiff = Math.abs(aMs - completedMs);
                const bDiff = Math.abs(bMs - completedMs);
                if (aDiff !== bDiff) return aDiff - bDiff;
            }
            return (Number.isFinite(bMs) ? bMs : 0) - (Number.isFinite(aMs) ? aMs : 0);
        })[0];
    }
    if (task.completedById) {
        return {
            actorId: task.completedById,
            actorName: formatMemberLabel(task.completedById, membersById, bestEntry?.actorId === task.completedById ? bestEntry.actorName : undefined),
            matchedHistoryEntryId: bestEntry?.actorId === task.completedById ? bestEntry.id : null
        };
    }
    if (bestEntry?.actorId) {
        return {
            actorId: bestEntry.actorId,
            actorName: formatMemberLabel(bestEntry.actorId, membersById, bestEntry.actorName),
            matchedHistoryEntryId: bestEntry.id
        };
    }
    return {
        actorId: null,
        actorName: null,
        matchedHistoryEntryId: null
    };
}
function formatUtcDateKey(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}
function getAvailableActivityYears(tasks, currentYear = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHoChiMinhCurrentYear"])()) {
    const years = new Set([
        currentYear,
        currentYear - 1,
        currentYear - 2
    ]);
    for (const task of tasks){
        const completedKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(task.completedAt);
        if (completedKey) years.add(Number(completedKey.slice(0, 4)));
        const createdKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(task.createdAt);
        if (createdKey) years.add(Number(createdKey.slice(0, 4)));
        for (const entry of task.history ?? []){
            const entryKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(entry.timestamp);
            if (entryKey) years.add(Number(entryKey.slice(0, 4)));
        }
    }
    return Array.from(years).filter((y)=>Number.isInteger(y) && y >= 2000 && y <= 2100).sort((a, b)=>b - a);
}
function buildTeamActivitySummary(tasks, members, year, memberFilter) {
    const membersById = new Map(members.map((member)=>[
            member.id,
            member
        ]));
    // Deduplicate tasks by id to avoid double counting
    const uniqueTasks = [];
    const seenTaskIds = new Set();
    for (const task of tasks){
        if (!task?.id || seenTaskIds.has(task.id)) continue;
        seenTaskIds.add(task.id);
        uniqueTasks.push(task);
    }
    const completedByDate = new Map();
    const otherActivitiesByDate = new Map();
    const unattributedDoneTasks = [];
    const yearPrefix = `${year}-`;
    for (const task of uniqueTasks){
        let matchedCompletionHistoryId = null;
        if (task.status === 'done' && task.completedAt) {
            const completedDateKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(task.completedAt);
            if (completedDateKey && completedDateKey.startsWith(yearPrefix)) {
                const completer = resolveTaskCompleter(task, membersById);
                matchedCompletionHistoryId = completer.matchedHistoryEntryId;
                const completedItem = {
                    task,
                    completedAt: task.completedAt,
                    completedTimeLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTimeHoChiMinh"])(task.completedAt),
                    completedDateKey,
                    completedById: completer.actorId,
                    completedByName: completer.actorName
                };
                if (!completer.actorId) {
                    unattributedDoneTasks.push(completedItem);
                }
                const matchesFilter = memberFilter === 'all' || completer.actorId === memberFilter;
                if (matchesFilter) {
                    const list = completedByDate.get(completedDateKey) ?? [];
                    list.push(completedItem);
                    completedByDate.set(completedDateKey, list);
                }
            }
        }
        // Collect other activities (never counted in heatmap totals/colors)
        const commentHistoryTimestamps = [];
        for (const entry of task.history ?? []){
            if (entry.id === matchedCompletionHistoryId) continue;
            if (memberFilter !== 'all' && entry.actorId !== memberFilter) continue;
            const dateKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(entry.timestamp);
            if (!dateKey || !dateKey.startsWith(yearPrefix)) continue;
            if ((entry.action || '').toLowerCase().includes('bình luận')) {
                const ms = new Date(entry.timestamp).getTime();
                if (Number.isFinite(ms)) commentHistoryTimestamps.push(ms);
            }
            const list = otherActivitiesByDate.get(dateKey) ?? [];
            list.push({
                id: `his-${task.id}-${entry.id}`,
                task,
                actorId: entry.actorId,
                actorName: formatMemberLabel(entry.actorId, membersById, entry.actorName),
                action: entry.action,
                timestamp: entry.timestamp,
                timeLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTimeHoChiMinh"])(entry.timestamp),
                kind: 'history'
            });
            otherActivitiesByDate.set(dateKey, list);
        }
        for (const comment of task.comments ?? []){
            if (memberFilter !== 'all' && comment.authorId !== memberFilter) continue;
            const dateKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(comment.createdAt);
            if (!dateKey || !dateKey.startsWith(yearPrefix)) continue;
            const cmtMs = new Date(comment.createdAt).getTime();
            const alreadyLoggedInHistory = Number.isFinite(cmtMs) && commentHistoryTimestamps.some((ts)=>Math.abs(ts - cmtMs) <= 5000);
            if (alreadyLoggedInHistory) continue;
            const list = otherActivitiesByDate.get(dateKey) ?? [];
            list.push({
                id: `cmt-${task.id}-${comment.id}`,
                task,
                actorId: comment.authorId,
                actorName: formatMemberLabel(comment.authorId, membersById, comment.authorName),
                action: `Bình luận: "${comment.content}"`,
                timestamp: comment.createdAt,
                timeLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTimeHoChiMinh"])(comment.createdAt),
                kind: 'comment'
            });
            otherActivitiesByDate.set(dateKey, list);
        }
    }
    // Build Monday-start calendar grid covering all days of `year`
    const jan1 = new Date(Date.UTC(year, 0, 1));
    const dec31 = new Date(Date.UTC(year, 11, 31));
    const jan1RowIndex = (jan1.getUTCDay() + 6) % 7; // Mon=0 .. Sun=6
    const dec31RowIndex = (dec31.getUTCDay() + 6) % 7;
    const gridStart = new Date(Date.UTC(year, 0, 1 - jan1RowIndex));
    const gridEnd = new Date(Date.UTC(year, 11, 31 + (6 - dec31RowIndex)));
    const weeks = [];
    const monthLabels = [];
    const daysByKey = {};
    let totalCompleted = 0;
    let activeDaysCount = 0;
    let peakDay = null;
    let cursor = new Date(gridStart);
    let weekIndex = 0;
    while(cursor.getTime() <= gridEnd.getTime()){
        const days = [];
        const weekStartKey = formatUtcDateKey(cursor);
        for(let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek += 1){
            const cellYear = cursor.getUTCFullYear();
            const cellMonth = cursor.getUTCMonth() + 1;
            const cellDay = cursor.getUTCDate();
            const dateKey = formatUtcDateKey(cursor);
            const inSelectedYear = cellYear === year;
            if (inSelectedYear && cellDay === 1) {
                monthLabels.push({
                    month: cellMonth,
                    label: `Th${cellMonth}`,
                    weekIndex
                });
            }
            const dayCompleted = inSelectedYear ? [
                ...completedByDate.get(dateKey) ?? []
            ].sort((a, b)=>new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()) : [];
            const dayOthers = inSelectedYear ? [
                ...otherActivitiesByDate.get(dateKey) ?? []
            ].sort((a, b)=>new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : [];
            const completedCount = inSelectedYear ? dayCompleted.length : 0;
            const level = inSelectedYear ? getHeatmapLevel(completedCount) : 0;
            if (inSelectedYear && completedCount > 0) {
                totalCompleted += completedCount;
                activeDaysCount += 1;
                if (!peakDay || completedCount > peakDay.count || completedCount === peakDay.count && dateKey > peakDay.dateKey) {
                    peakDay = {
                        dateKey,
                        count: completedCount
                    };
                }
            }
            const cell = {
                dateKey,
                year: cellYear,
                month: cellMonth,
                dayOfMonth: cellDay,
                inSelectedYear,
                completedCount,
                level,
                completedTasks: dayCompleted,
                otherActivities: dayOthers
            };
            if (inSelectedYear) {
                daysByKey[dateKey] = cell;
            }
            days.push(cell);
            cursor.setUTCDate(cursor.getUTCDate() + 1);
        }
        weeks.push({
            weekIndex,
            weekStartKey,
            days
        });
        weekIndex += 1;
    }
    return {
        year,
        memberFilter,
        totalCompleted,
        activeDaysCount,
        peakDay,
        unattributedDoneCount: unattributedDoneTasks.length,
        unattributedDoneTasks,
        weeks,
        monthLabels,
        daysByKey
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/teamCalendarUtils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildCalendarPeriod",
    ()=>buildCalendarPeriod,
    "isValidYmd",
    ()=>isValidYmd,
    "partitionTasksForCalendar",
    ()=>partitionTasksForCalendar,
    "resolveTaskCalendarEntries",
    ()=>resolveTaskCalendarEntries,
    "shiftCalendarAnchor",
    ()=>shiftCalendarAnchor,
    "sortCalendarItems",
    ()=>sortCalendarItems,
    "sortUnscheduledTasks",
    ()=>sortUnscheduledTasks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dateUtils.ts [app-client] (ecmascript)");
;
const WEEKDAY_LABELS_MON_FIRST = [
    'Thứ 2',
    'Thứ 3',
    'Thứ 4',
    'Thứ 5',
    'Thứ 6',
    'Thứ 7',
    'Chủ nhật'
];
const SHORT_WEEKDAY_LABELS_MON_FIRST = [
    'T2',
    'T3',
    'T4',
    'T5',
    'T6',
    'T7',
    'CN'
];
const PRIORITY_WEIGHT = {
    high: 0,
    normal: 1,
    low: 2
};
const MAX_SPAN_DAYS = 90;
function parseYmd(dateKey) {
    const [y, m, d] = dateKey.split('-').map(Number);
    return {
        year: Number.isFinite(y) ? y : 2026,
        month: Number.isFinite(m) ? m : 1,
        day: Number.isFinite(d) ? d : 1
    };
}
function formatUtcYmd(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}
function addDaysYmd(dateKey, deltaDays) {
    const { year, month, day } = parseYmd(dateKey);
    const dt = new Date(Date.UTC(year, month - 1, day + deltaDays));
    return formatUtcYmd(dt);
}
function getMondayOfWeek(dateKey) {
    const { year, month, day } = parseYmd(dateKey);
    const dt = new Date(Date.UTC(year, month - 1, day));
    const monIndex = (dt.getUTCDay() + 6) % 7;
    dt.setUTCDate(dt.getUTCDate() - monIndex);
    return formatUtcYmd(dt);
}
function isValidYmd(value) {
    return Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value));
}
function findInProgressStartKey(task) {
    let earliest = null;
    for (const entry of task.history ?? []){
        const movedToInProgress = entry.changes?.some((c)=>c.field === 'status' && (c.newValue === 'Đang làm' || c.newValue === 'in_progress')) || /sang\s+Đang làm/i.test(entry.action || '');
        if (!movedToInProgress) continue;
        const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(entry.timestamp);
        if (key && (!earliest || key < earliest)) {
            earliest = key;
        }
    }
    return earliest;
}
function enumerateDateKeys(startKey, endKey) {
    const keys = [];
    let cursor = startKey;
    let guard = 0;
    while(cursor <= endKey && guard < MAX_SPAN_DAYS){
        keys.push(cursor);
        cursor = addDaysYmd(cursor, 1);
        guard += 1;
    }
    return keys;
}
function resolveTaskCalendarEntries(task, todayKey) {
    const explicitStart = isValidYmd(task.startDate) ? task.startDate : null;
    const dueKey = isValidYmd(task.dueDate) ? task.dueDate : null;
    const completedKey = task.status === 'done' && task.completedAt ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(task.completedAt) : null;
    const inProgressStart = findInProgressStartKey(task);
    const createdKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toHoChiMinhDateKey"])(task.createdAt);
    let spanStart = null;
    let spanEnd = null;
    if (task.status === 'done') {
        if (completedKey) {
            spanEnd = completedKey;
            spanStart = explicitStart ?? inProgressStart ?? dueKey ?? completedKey;
            if (spanStart > spanEnd) spanStart = spanEnd;
        } else if (dueKey) {
            spanStart = explicitStart && explicitStart <= dueKey ? explicitStart : dueKey;
            spanEnd = dueKey;
        } else {
            return null;
        }
    } else if (dueKey) {
        if (task.status === 'in_progress' || task.status === 'waiting') {
            spanStart = explicitStart ?? inProgressStart ?? createdKey ?? dueKey;
            if (spanStart > dueKey) spanStart = dueKey;
            spanEnd = dueKey;
        } else {
            // todo
            spanStart = explicitStart && explicitStart <= dueKey ? explicitStart : dueKey;
            spanEnd = dueKey;
        }
    } else if (explicitStart) {
        spanStart = explicitStart;
        spanEnd = explicitStart >= todayKey ? explicitStart : todayKey;
    } else {
        return null;
    }
    const dateKeys = enumerateDateKeys(spanStart, spanEnd);
    const taskOverdue = task.status !== 'done' && Boolean(dueKey && dueKey < todayKey);
    return dateKeys.map((dateKey, idx)=>{
        const spanPosition = dateKeys.length === 1 ? 'single' : idx === 0 ? 'start' : idx === dateKeys.length - 1 ? 'end' : 'middle';
        let dayStatus = task.status;
        if (task.status === 'done' && completedKey) {
            dayStatus = dateKey === completedKey ? 'done' : 'in_progress';
        }
        return {
            dateKey,
            item: {
                task,
                dayStatus,
                isOverdue: taskOverdue,
                spanPosition,
                spanStartKey: spanStart,
                spanEndKey: spanEnd
            }
        };
    });
}
function sortCalendarItems(items) {
    return [
        ...items
    ].sort((a, b)=>{
        const aDone = a.dayStatus === 'done' ? 1 : 0;
        const bDone = b.dayStatus === 'done' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        const aOverdue = a.isOverdue ? 0 : 1;
        const bOverdue = b.isOverdue ? 0 : 1;
        if (aOverdue !== bOverdue) return aOverdue - bOverdue;
        const pDiff = PRIORITY_WEIGHT[a.task.priority] - PRIORITY_WEIGHT[b.task.priority];
        if (pDiff !== 0) return pDiff;
        return b.task.updatedAt.localeCompare(a.task.updatedAt);
    });
}
function sortUnscheduledTasks(tasks) {
    return [
        ...tasks
    ].sort((a, b)=>{
        const aDone = a.status === 'done' ? 1 : 0;
        const bDone = b.status === 'done' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        const pDiff = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
        if (pDiff !== 0) return pDiff;
        return b.updatedAt.localeCompare(a.updatedAt);
    });
}
function partitionTasksForCalendar(tasks, memberFilter, statusFilter, todayKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHoChiMinhTodayString"])()) {
    const seenIds = new Set();
    const scheduledByDate = new Map();
    const unscheduledTasks = [];
    let totalFilteredCount = 0;
    for (const task of tasks){
        if (!task?.id || seenIds.has(task.id)) continue;
        seenIds.add(task.id);
        if (memberFilter !== 'all' && !task.assigneeIds.includes(memberFilter)) {
            continue;
        }
        const entries = resolveTaskCalendarEntries(task, todayKey);
        if (!entries) {
            if (statusFilter === 'all' || task.status === statusFilter) {
                unscheduledTasks.push(task);
                totalFilteredCount += 1;
            }
            continue;
        }
        let matchedAnyDay = false;
        for (const { dateKey, item } of entries){
            if (statusFilter !== 'all' && item.dayStatus !== statusFilter) {
                continue;
            }
            matchedAnyDay = true;
            const list = scheduledByDate.get(dateKey) ?? [];
            list.push(item);
            scheduledByDate.set(dateKey, list);
        }
        if (matchedAnyDay) {
            totalFilteredCount += 1;
        }
    }
    for (const [dateKey, list] of scheduledByDate.entries()){
        scheduledByDate.set(dateKey, sortCalendarItems(list));
    }
    return {
        scheduledByDate,
        unscheduledTasks: sortUnscheduledTasks(unscheduledTasks),
        totalFilteredCount
    };
}
function shiftCalendarAnchor(anchorKey, mode, direction) {
    if (mode === 'workweek' || mode === 'full_week') {
        return addDaysYmd(anchorKey, direction * 7);
    }
    const { year, month } = parseYmd(anchorKey);
    const shifted = new Date(Date.UTC(year, month - 1 + direction, 1));
    return formatUtcYmd(shifted);
}
function formatWeekRangeLabel(startKey, endKey) {
    const s = parseYmd(startKey);
    const e = parseYmd(endKey);
    if (s.year === e.year && s.month === e.month) {
        return `${s.day} – ${e.day} tháng ${s.month}, ${s.year}`;
    }
    if (s.year === e.year) {
        return `${s.day} th${s.month} – ${e.day} th${e.month}, ${s.year}`;
    }
    return `${s.day}/${s.month}/${s.year} – ${e.day}/${e.month}/${e.year}`;
}
function buildCalendarPeriod(anchorKey, mode, scheduledByDate, todayKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHoChiMinhTodayString"])()) {
    const anchor = parseYmd(anchorKey);
    const makeDay = (dateKey, currentMonth, currentYear)=>{
        const { year, month, day } = parseYmd(dateKey);
        const dt = new Date(Date.UTC(year, month - 1, day));
        const weekdayIndex = (dt.getUTCDay() + 6) % 7;
        return {
            dateKey,
            year,
            month,
            dayOfMonth: day,
            weekdayIndex,
            weekdayLabel: WEEKDAY_LABELS_MON_FIRST[weekdayIndex],
            shortWeekdayLabel: SHORT_WEEKDAY_LABELS_MON_FIRST[weekdayIndex],
            isToday: dateKey === todayKey,
            isWeekend: weekdayIndex >= 5,
            inCurrentMonth: year === currentYear && month === currentMonth,
            items: scheduledByDate.get(dateKey) ?? []
        };
    };
    if (mode === 'workweek' || mode === 'full_week') {
        const mondayKey = getMondayOfWeek(anchorKey);
        const dayCount = mode === 'workweek' ? 5 : 7;
        const days = [];
        for(let i = 0; i < dayCount; i += 1){
            const key = addDaysYmd(mondayKey, i);
            days.push(makeDay(key, anchor.month, anchor.year));
        }
        return {
            mode,
            rangeLabel: formatWeekRangeLabel(days[0].dateKey, days[days.length - 1].dateKey),
            days,
            weeks: [
                days
            ]
        };
    }
    // Month mode: Monday of week containing 1st -> Sunday of week containing last day
    const firstOfMonthKey = formatUtcYmd(new Date(Date.UTC(anchor.year, anchor.month - 1, 1)));
    const lastOfMonthDate = new Date(Date.UTC(anchor.year, anchor.month, 0));
    const lastOfMonthKey = formatUtcYmd(lastOfMonthDate);
    const lastMonIndex = (lastOfMonthDate.getUTCDay() + 6) % 7;
    const gridStartKey = getMondayOfWeek(firstOfMonthKey);
    const gridEndKey = addDaysYmd(lastOfMonthKey, 6 - lastMonIndex);
    const days = [];
    const weeks = [];
    let cursorKey = gridStartKey;
    while(cursorKey <= gridEndKey){
        const week = [];
        for(let i = 0; i < 7; i += 1){
            const bucket = makeDay(cursorKey, anchor.month, anchor.year);
            days.push(bucket);
            week.push(bucket);
            cursorKey = addDaysYmd(cursorKey, 1);
        }
        weeks.push(week);
    }
    return {
        mode,
        rangeLabel: `Tháng ${anchor.month}, ${anchor.year}`,
        days,
        weeks
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/runtime/apis.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Local Next.js fallback shim for RedAI App Builder's virtual '@/runtime/apis'.
// On RedAI App Viewer, '@/runtime/apis' is provided by the platform runtime.
__turbopack_context__.s([
    "countRecordsAsync",
    ()=>countRecordsAsync,
    "createRecordsAsync",
    ()=>createRecordsAsync,
    "deleteByFilterAsync",
    ()=>deleteByFilterAsync,
    "linkRecordsBulkAsync",
    ()=>linkRecordsBulkAsync,
    "listRecordsAsync",
    ()=>listRecordsAsync,
    "unlinkRecordsBulkAsync",
    ()=>unlinkRecordsBulkAsync,
    "updateRecordsAsync",
    ()=>updateRecordsAsync
]);
async function listRecordsAsync(_params) {
    return {
        statusCode: 200,
        result: {
            list: []
        }
    };
}
async function countRecordsAsync(_params) {
    return {
        statusCode: 200,
        result: {
            count: 0
        }
    };
}
async function createRecordsAsync(_params) {
    return {
        statusCode: 200,
        result: []
    };
}
async function updateRecordsAsync(_params) {
    return {
        statusCode: 200,
        result: []
    };
}
async function deleteByFilterAsync(_params) {
    return {
        statusCode: 200,
        result: {}
    };
}
async function linkRecordsBulkAsync(_params) {
    return {
        statusCode: 200,
        result: {}
    };
}
async function unlinkRecordsBulkAsync(_params) {
    return {
        statusCode: 200,
        result: {}
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/taskService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "taskService",
    ()=>taskService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockTasks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/mockTasks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/teamMemberService.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dateUtils.ts [app-client] (ecmascript)");
;
;
;
;
const STORAGE_KEY = 'redai_team_tasks_v1';
const ACTOR_STORAGE_KEY = 'redai_team_active_actor_v1';
function uniqueMemberIds(ids) {
    return Array.from(new Set(ids));
}
function formatAssigneeNames(ids) {
    if (ids.length === 0) return 'Chưa phân công';
    return ids.map((id)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].findMember(id)?.name ?? 'Thành viên').join(', ');
}
function haveSameAssignees(a, b) {
    if (a.length !== b.length) return false;
    const sortedA = [
        ...a
    ].sort();
    const sortedB = [
        ...b
    ].sort();
    return sortedA.every((val, idx)=>val === sortedB[idx]);
}
/**
 * Safely upgrades persisted tasks from earlier localStorage versions
 * (including migrating legacy single `assigneeId` to `assigneeIds[]`)
 * without discarding user edits.
 */ function normalizeTaskRecord(rawTask) {
    const teamId = rawTask.teamId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"];
    const createdById = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isMember(rawTask.createdById, teamId) ? rawTask.createdById : 'an';
    const rawAssigneeList = Array.isArray(rawTask.assigneeIds) ? rawTask.assigneeIds : rawTask.assigneeId ? [
        rawTask.assigneeId
    ] : [];
    const assigneeIds = uniqueMemberIds(rawAssigneeList.filter((id)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isMember(id, teamId)));
    const attachments = Array.isArray(rawTask.attachments) ? rawTask.attachments : [];
    return {
        id: rawTask.id || `task-${Date.now()}`,
        teamId,
        title: rawTask.title || 'Công việc chưa đặt tên',
        description: rawTask.description || '',
        status: rawTask.status || 'todo',
        priority: rawTask.priority || 'normal',
        createdById,
        assigneeIds,
        startDate: rawTask.startDate ?? null,
        dueDate: rawTask.dueDate ?? null,
        category: rawTask.category,
        waitingNote: rawTask.waitingNote,
        attachments,
        attachmentsCount: typeof rawTask.attachmentsCount === 'number' ? Math.max(rawTask.attachmentsCount, attachments.length) : attachments.length,
        comments: Array.isArray(rawTask.comments) ? rawTask.comments : [],
        history: Array.isArray(rawTask.history) ? rawTask.history : [],
        createdAt: rawTask.createdAt || new Date().toISOString(),
        updatedAt: rawTask.updatedAt || new Date().toISOString(),
        completedAt: rawTask.completedAt ?? null,
        completedById: rawTask.completedById ?? null
    };
}
const taskService = {
    loadTasks () {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockTasks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createInitialMockTasks"])();
                window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
                return seed;
            }
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed) || parsed.length === 0) {
                const seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockTasks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createInitialMockTasks"])();
                window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
                return seed;
            }
            return parsed.map((item)=>normalizeTaskRecord(item));
        } catch  {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockTasks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createInitialMockTasks"])();
        }
    },
    saveTasks (tasks) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        } catch  {
        // Ignore storage quota errors in restricted environments
        }
    },
    loadActiveActor () {
        const activeMembers = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].getActiveMembers();
        const fallbackId = activeMembers[0]?.id ?? 'an';
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const saved = window.localStorage.getItem(ACTOR_STORAGE_KEY);
        if (saved && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isActiveMember(saved)) {
            return saved;
        }
        return fallbackId;
    },
    saveActiveActor (actorId) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        window.localStorage.setItem(ACTOR_STORAGE_KEY, actorId);
    },
    resetSampleData () {
        const fresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$mockTasks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createInitialMockTasks"])();
        this.saveTasks(fresh);
        return fresh;
    },
    createTask (tasks, input, actorId) {
        const teamId = input.teamId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"];
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isActiveMember(actorId, teamId)) {
            throw new Error('Người tạo không phải thành viên đang hoạt động trong team.');
        }
        const nextAssigneeIds = uniqueMemberIds(input.assigneeIds);
        for (const memberId of nextAssigneeIds){
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isActiveMember(memberId, teamId)) {
                throw new Error('Chỉ có thể giao việc cho thành viên đang hoạt động trong team.');
            }
        }
        // Automatically move from 'todo' to 'in_progress' when assigned to at least 1 person
        const effectiveStatus = nextAssigneeIds.length > 0 && input.status === 'todo' ? 'in_progress' : input.status;
        const now = new Date().toISOString();
        const actor = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].findMember(actorId);
        if (!actor) throw new Error('Không tìm thấy thành viên đang thao tác.');
        const assigneeText = nextAssigneeIds.length > 0 ? `giao cho ${formatAssigneeNames(nextAssigneeIds)}` : 'chưa phân công';
        const historyEntry = {
            id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            actorId,
            actorName: actor.name,
            action: `Tạo công việc (${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_LABELS"][effectiveStatus]}, ${assigneeText})`,
            ...effectiveStatus === 'done' ? {
                changes: [
                    {
                        field: 'status',
                        fieldLabel: 'Trạng thái',
                        oldValue: null,
                        newValue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_LABELS"].done
                    }
                ]
            } : {},
            timestamp: now
        };
        const effectiveStartDate = input.startDate !== undefined ? input.startDate || null : effectiveStatus === 'in_progress' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHoChiMinhTodayString"])() : null;
        const created = {
            id: `task-${Date.now()}`,
            teamId,
            title: input.title.trim(),
            description: (input.description ?? '').trim(),
            status: effectiveStatus,
            priority: input.priority,
            createdById: actorId,
            assigneeIds: nextAssigneeIds,
            startDate: effectiveStartDate,
            dueDate: input.dueDate || null,
            category: input.category?.trim() || undefined,
            waitingNote: effectiveStatus === 'waiting' ? (input.waitingNote ?? '').trim() : undefined,
            attachments: [],
            attachmentsCount: 0,
            comments: [],
            history: [
                historyEntry
            ],
            createdAt: now,
            updatedAt: now,
            completedAt: effectiveStatus === 'done' ? now : null,
            completedById: effectiveStatus === 'done' ? actorId : null
        };
        const nextTasks = [
            created,
            ...tasks
        ];
        this.saveTasks(nextTasks);
        return {
            tasks: nextTasks,
            created
        };
    },
    updateTask (tasks, taskId, patch, actorId) {
        const existing = tasks.find((t)=>t.id === taskId);
        if (!existing) return {
            tasks,
            updated: null
        };
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isActiveMember(actorId, existing.teamId)) {
            throw new Error('Người chỉnh sửa không phải thành viên đang hoạt động trong team.');
        }
        const nextAssigneeIds = patch.assigneeIds !== undefined ? uniqueMemberIds(patch.assigneeIds) : existing.assigneeIds;
        if (patch.assigneeIds !== undefined) {
            for (const memberId of nextAssigneeIds){
                const wasAlreadyAssigned = existing.assigneeIds.includes(memberId);
                if (!wasAlreadyAssigned && !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isActiveMember(memberId, existing.teamId)) {
                    throw new Error('Chỉ có thể giao việc cho thành viên đang hoạt động trong team.');
                }
            }
        }
        // Auto-transition unassigned/todo task to 'in_progress' when newly assigned
        const requestedStatus = patch.status ?? existing.status;
        const effectiveStatus = existing.assigneeIds.length === 0 && nextAssigneeIds.length > 0 && requestedStatus === 'todo' ? 'in_progress' : requestedStatus;
        const now = new Date().toISOString();
        const actor = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].findMember(actorId);
        if (!actor) throw new Error('Không tìm thấy thành viên đang thao tác.');
        const summaryParts = [];
        const fieldChanges = [];
        if (patch.title !== undefined && patch.title.trim() !== existing.title) {
            const nextTitle = patch.title.trim();
            summaryParts.push(`đổi tên thành "${nextTitle}"`);
            fieldChanges.push({
                field: 'title',
                fieldLabel: 'Tên công việc',
                oldValue: existing.title,
                newValue: nextTitle
            });
        }
        if (effectiveStatus !== existing.status) {
            summaryParts.push(`chuyển trạng thái từ ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_LABELS"][existing.status]} sang ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_LABELS"][effectiveStatus]}`);
            fieldChanges.push({
                field: 'status',
                fieldLabel: 'Trạng thái',
                oldValue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_LABELS"][existing.status],
                newValue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_LABELS"][effectiveStatus]
            });
        }
        if (patch.assigneeIds !== undefined && !haveSameAssignees(nextAssigneeIds, existing.assigneeIds)) {
            const oldNames = formatAssigneeNames(existing.assigneeIds);
            const nextNames = formatAssigneeNames(nextAssigneeIds);
            summaryParts.push(`đổi người phụ trách thành ${nextNames}`);
            fieldChanges.push({
                field: 'assigneeIds',
                fieldLabel: 'Người phụ trách',
                oldValue: oldNames,
                newValue: nextNames
            });
        }
        if (patch.priority !== undefined && patch.priority !== existing.priority) {
            summaryParts.push(`đổi ưu tiên sang ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRIORITY_META"][patch.priority].label}`);
            fieldChanges.push({
                field: 'priority',
                fieldLabel: 'Mức ưu tiên',
                oldValue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRIORITY_META"][existing.priority].label,
                newValue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PRIORITY_META"][patch.priority].label
            });
        }
        if (patch.dueDate !== undefined && (patch.dueDate || null) !== existing.dueDate) {
            summaryParts.push(`đổi hạn thành ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(patch.dueDate)}`);
            fieldChanges.push({
                field: 'dueDate',
                fieldLabel: 'Hạn hoàn thành',
                oldValue: existing.dueDate ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(existing.dueDate) : null,
                newValue: patch.dueDate ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDateVi"])(patch.dueDate) : null
            });
        }
        if (patch.waitingNote !== undefined && (patch.waitingNote || '').trim() !== (existing.waitingNote || '')) {
            const nextNote = (patch.waitingNote || '').trim();
            summaryParts.push('cập nhật ghi chú chờ xử lý');
            fieldChanges.push({
                field: 'waitingNote',
                fieldLabel: 'Ghi chú chờ',
                oldValue: existing.waitingNote || null,
                newValue: nextNote || null
            });
        }
        if (patch.description !== undefined && patch.description.trim() !== existing.description) {
            summaryParts.push('cập nhật mô tả');
            fieldChanges.push({
                field: 'description',
                fieldLabel: 'Mô tả',
                oldValue: existing.description || null,
                newValue: patch.description.trim() || null
            });
        }
        if (patch.category !== undefined && (patch.category || undefined) !== existing.category) {
            summaryParts.push(`đổi nhãn thành ${patch.category || 'Không có'}`);
            fieldChanges.push({
                field: 'category',
                fieldLabel: 'Nhãn loại',
                oldValue: existing.category || null,
                newValue: patch.category || null
            });
        }
        let nextStartDate = patch.startDate !== undefined ? patch.startDate || null : existing.startDate ?? null;
        if (patch.startDate === undefined && !nextStartDate && effectiveStatus === 'in_progress' && existing.status !== 'in_progress') {
            nextStartDate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dateUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getHoChiMinhTodayString"])();
        }
        let nextCompletedAt = existing.completedAt ?? null;
        let nextCompletedById = existing.completedById ?? null;
        if (effectiveStatus === 'done' && existing.status !== 'done') {
            nextCompletedAt = now;
            nextCompletedById = actorId;
        } else if (effectiveStatus !== 'done' && existing.status === 'done') {
            nextCompletedAt = null;
            nextCompletedById = null;
        }
        const historyEntry = fieldChanges.length > 0 ? {
            id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            actorId,
            actorName: actor.name,
            action: capitalizeFirst(summaryParts.join(', ')),
            changes: fieldChanges,
            timestamp: now
        } : null;
        const updated = {
            ...existing,
            ...patch,
            status: effectiveStatus,
            assigneeIds: nextAssigneeIds,
            title: patch.title !== undefined ? patch.title.trim() : existing.title,
            description: patch.description !== undefined ? patch.description.trim() : existing.description,
            startDate: nextStartDate,
            dueDate: patch.dueDate !== undefined ? patch.dueDate || null : existing.dueDate,
            category: patch.category !== undefined ? patch.category.trim() || undefined : existing.category,
            waitingNote: effectiveStatus === 'waiting' ? (patch.waitingNote !== undefined ? patch.waitingNote : existing.waitingNote || '').trim() : undefined,
            updatedAt: now,
            completedAt: nextCompletedAt,
            completedById: nextCompletedById,
            history: historyEntry ? [
                historyEntry,
                ...existing.history
            ] : existing.history
        };
        const nextTasks = tasks.map((t)=>t.id === taskId ? updated : t);
        this.saveTasks(nextTasks);
        return {
            tasks: nextTasks,
            updated
        };
    },
    moveTaskStatus (tasks, taskId, targetStatus, actorId, waitingNote) {
        return this.updateTask(tasks, taskId, {
            status: targetStatus,
            ...targetStatus === 'waiting' && waitingNote !== undefined ? {
                waitingNote
            } : {}
        }, actorId);
    },
    addComment (tasks, taskId, content, actorId) {
        const trimmed = content.trim();
        if (!trimmed) return {
            tasks,
            updated: null
        };
        const existing = tasks.find((t)=>t.id === taskId);
        if (!existing) return {
            tasks,
            updated: null
        };
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].isActiveMember(actorId, existing.teamId)) {
            throw new Error('Người bình luận không phải thành viên đang hoạt động trong team.');
        }
        const now = new Date().toISOString();
        const actor = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].findMember(actorId);
        if (!actor) throw new Error('Không tìm thấy thành viên đang thao tác.');
        const newComment = {
            id: `cmt-${Date.now()}`,
            authorId: actorId,
            authorName: actor.name,
            content: trimmed,
            createdAt: now
        };
        const historyEntry = {
            id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            actorId,
            actorName: actor.name,
            action: 'Thêm bình luận mới',
            timestamp: now
        };
        const updated = {
            ...existing,
            comments: [
                ...existing.comments,
                newComment
            ],
            history: [
                historyEntry,
                ...existing.history
            ],
            updatedAt: now
        };
        const nextTasks = tasks.map((t)=>t.id === taskId ? updated : t);
        this.saveTasks(nextTasks);
        return {
            tasks: nextTasks,
            updated
        };
    },
    reassignMemberOpenTasks (tasks, leavingMemberId, targetAssigneeId, actorId) {
        const leavingMember = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].findMember(leavingMemberId);
        const leavingName = leavingMember?.name ?? 'Thành viên';
        const nextAssignee = targetAssigneeId ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].findMember(targetAssigneeId) : null;
        if (targetAssigneeId && (!nextAssignee || !nextAssignee.isActive)) {
            throw new Error('Thành viên nhận bàn giao phải đang hoạt động trong team.');
        }
        const actor = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$teamMemberService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["teamMemberService"].findMember(actorId);
        const actorName = actor?.name ?? 'Hệ thống';
        const now = new Date().toISOString();
        let affectedCount = 0;
        const nextTasks = tasks.map((task)=>{
            if (!task.assigneeIds.includes(leavingMemberId) || task.status === 'done') {
                return task;
            }
            affectedCount += 1;
            const oldNames = formatAssigneeNames(task.assigneeIds);
            const remaining = task.assigneeIds.filter((id)=>id !== leavingMemberId);
            const nextAssigneeIds = targetAssigneeId ? uniqueMemberIds([
                ...remaining,
                targetAssigneeId
            ]) : remaining;
            const newNames = formatAssigneeNames(nextAssigneeIds);
            const historyEntry = {
                id: `his-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                actorId,
                actorName,
                action: nextAssignee ? `Bàn giao công việc từ ${leavingName} sang ${nextAssignee.name} khi ${leavingName} rời team` : `Gỡ ${leavingName} khỏi công việc khi rời team`,
                changes: [
                    {
                        field: 'assigneeIds',
                        fieldLabel: 'Người phụ trách',
                        oldValue: oldNames,
                        newValue: newNames
                    }
                ],
                timestamp: now
            };
            return {
                ...task,
                assigneeIds: nextAssigneeIds,
                updatedAt: now,
                history: [
                    historyEntry,
                    ...task.history
                ]
            };
        });
        if (affectedCount > 0) {
            this.saveTasks(nextTasks);
        }
        return {
            tasks: nextTasks,
            affectedCount
        };
    },
    deleteTask (tasks, taskId) {
        const nextTasks = tasks.filter((t)=>t.id !== taskId);
        this.saveTasks(nextTasks);
        return nextTasks;
    }
};
function capitalizeFirst(value) {
    if (!value) return value;
    return value.charAt(0).toUpperCase() + value.slice(1);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/teamMemberService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "teamMemberService",
    ()=>teamMemberService,
    "useActiveTeamMembers",
    ()=>useActiveTeamMembers,
    "useTeamMembers",
    ()=>useTeamMembers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/teamData.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
const STORAGE_KEY = 'redai_team_members_v1';
const colors = [
    [
        'bg-fuchsia-600',
        'ring-fuchsia-300'
    ],
    [
        'bg-cyan-600',
        'ring-cyan-300'
    ],
    [
        'bg-violet-600',
        'ring-violet-300'
    ],
    [
        'bg-rose-600',
        'ring-rose-300'
    ],
    [
        'bg-teal-600',
        'ring-teal-300'
    ]
];
let snapshot = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TEAM_MEMBERS"];
const listeners = new Set();
function publish(members) {
    snapshot = members;
    listeners.forEach((listener)=>listener());
}
function normalizeMember(raw) {
    const isActive = raw.isActive !== false;
    return {
        id: raw.id || `member-${Date.now()}`,
        teamId: raw.teamId || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
        name: raw.name || raw.fullName || 'Thành viên',
        fullName: raw.fullName || raw.name || 'Thành viên',
        email: raw.email,
        role: raw.role || 'Thành viên',
        initials: raw.initials || 'TV',
        avatarBg: raw.avatarBg || 'bg-slate-600',
        avatarText: raw.avatarText || 'text-white',
        ringColor: raw.ringColor || 'ring-slate-300',
        isActive,
        leftAt: isActive ? null : raw.leftAt || new Date().toISOString()
    };
}
function readSavedMembers() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
        if (!Array.isArray(parsed)) return [];
        return parsed.filter((member)=>Boolean(member && typeof member === 'object' && typeof member.id === 'string')).map((member)=>normalizeMember(member));
    } catch  {
        return [];
    }
}
function persistMembers(members) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    } catch  {
    // Ignore storage quota errors in restricted environments
    }
}
const teamMemberService = {
    getSnapshot: ()=>snapshot,
    getServerSnapshot: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TEAM_MEMBERS"],
    subscribe (listener) {
        listeners.add(listener);
        return ()=>listeners.delete(listener);
    },
    loadMembers () {
        const saved = readSavedMembers();
        const savedById = new Map(saved.map((item)=>[
                item.id,
                item
            ]));
        const mergedSeeds = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TEAM_MEMBERS"].map((seed)=>{
            const override = savedById.get(seed.id);
            if (!override) return seed;
            return normalizeMember({
                ...seed,
                isActive: override.isActive,
                leftAt: override.leftAt
            });
        });
        const extraMembers = saved.filter((item)=>!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TEAM_MEMBERS"].some((seed)=>seed.id === item.id));
        return [
            ...mergedSeeds,
            ...extraMembers
        ];
    },
    initialize () {
        const members = this.loadMembers();
        publish(members);
        return members;
    },
    findMember (id) {
        return this.loadMembers().find((member)=>member.id === id);
    },
    /** Checks whether member belongs to the team (including left members for historical records). */ isMember (id, teamId = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"]) {
        return Boolean(id && this.loadMembers().some((member)=>member.id === id && member.teamId === teamId));
    },
    /** Checks whether member is currently active in the team (for new assignments & active actions). */ isActiveMember (id, teamId = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"]) {
        return Boolean(id && this.loadMembers().some((member)=>member.id === id && member.teamId === teamId && member.isActive));
    },
    getActiveMembers (teamId = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"]) {
        return this.loadMembers().filter((member)=>member.teamId === teamId && member.isActive);
    },
    addMember (input) {
        const current = this.loadMembers();
        const fullName = input.fullName.trim().replace(/\s+/g, ' ');
        const email = input.email?.trim().toLowerCase() || undefined;
        if (current.some((member)=>member.fullName.toLocaleLowerCase('vi') === fullName.toLocaleLowerCase('vi'))) {
            throw new Error('Tên thành viên này đã có trong team.');
        }
        if (email && current.some((member)=>member.email?.toLowerCase() === email)) {
            throw new Error('Email này đã được dùng trong team.');
        }
        const nameParts = fullName.split(' ');
        const initials = nameParts.slice(-2).map((part)=>part[0]).join('').toLocaleUpperCase('vi');
        const [avatarBg, ringColor] = colors[current.length % colors.length];
        const member = {
            id: `member-${globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)}`,
            teamId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$teamData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_TEAM_ID"],
            name: nameParts[nameParts.length - 1] || fullName,
            fullName,
            email,
            role: input.role?.trim() || 'Thành viên',
            initials,
            avatarBg,
            avatarText: 'text-white',
            ringColor,
            isActive: true,
            leftAt: null
        };
        const members = [
            ...current,
            member
        ];
        persistMembers(members);
        publish(members);
        return member;
    },
    leaveTeam (memberId) {
        const current = this.loadMembers();
        const target = current.find((member)=>member.id === memberId);
        if (!target) {
            throw new Error('Không tìm thấy thành viên này trong team.');
        }
        if (!target.isActive) {
            throw new Error(`${target.name} đã rời team trước đó.`);
        }
        const activeMembers = current.filter((member)=>member.teamId === target.teamId && member.isActive);
        if (activeMembers.length <= 1) {
            throw new Error('Không thể ngừng tham gia vì đây là thành viên duy nhất còn lại trong team.');
        }
        const now = new Date().toISOString();
        const updatedTarget = {
            ...target,
            isActive: false,
            leftAt: now
        };
        const nextMembers = current.map((member)=>member.id === memberId ? updatedTarget : member);
        persistMembers(nextMembers);
        publish(nextMembers);
        return updatedTarget;
    },
    restoreMember (memberId) {
        const current = this.loadMembers();
        const target = current.find((member)=>member.id === memberId);
        if (!target) {
            throw new Error('Không tìm thấy hồ sơ thành viên.');
        }
        if (target.isActive) {
            return target;
        }
        const restored = {
            ...target,
            isActive: true,
            leftAt: null
        };
        const nextMembers = current.map((member)=>member.id === memberId ? restored : member);
        persistMembers(nextMembers);
        publish(nextMembers);
        return restored;
    }
};
function useTeamMembers() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(teamMemberService.subscribe, teamMemberService.getSnapshot, teamMemberService.getServerSnapshot);
}
_s(useTeamMembers, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
function useActiveTeamMembers() {
    _s1();
    const members = useTeamMembers();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useActiveTeamMembers.useMemo": ()=>members.filter({
                "useActiveTeamMembers.useMemo": (member)=>member.isActive
            }["useActiveTeamMembers.useMemo"])
    }["useActiveTeamMembers.useMemo"], [
        members
    ]);
}
_s1(useActiveTeamMembers, "TKiSHvmDDfhyKOXgsmG5l5eIgVk=", false, function() {
    return [
        useTeamMembers
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/teamSummaryService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QLCV_REMINDER_CONFIG_TABLE",
    ()=>QLCV_REMINDER_CONFIG_TABLE,
    "QLCV_SOURCE_TABLES",
    ()=>QLCV_SOURCE_TABLES,
    "QLCV_SYNC_REPORT_TABLE",
    ()=>QLCV_SYNC_REPORT_TABLE,
    "QLCV_TASK_TABLES",
    ()=>QLCV_TASK_TABLES,
    "SOURCE_DESCRIPTIONS",
    ()=>SOURCE_DESCRIPTIONS,
    "fetchTeamSummarySnapshot",
    ()=>fetchTeamSummarySnapshot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$runtime$2f$apis$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/runtime/apis.ts [app-client] (ecmascript)");
;
const QLCV_SOURCE_TABLES = [
    'kanban_tasks',
    'QLCV - Dự án',
    'QLCV - Nhiệm vụ',
    'Quản lý công việc',
    'Danh sách công việc'
];
const QLCV_TASK_TABLES = [
    'kanban_tasks',
    'QLCV - Nhiệm vụ',
    'Quản lý công việc',
    'Danh sách công việc'
];
const SOURCE_DESCRIPTIONS = {
    kanban_tasks: 'Bảng Kanban chính của MiniApp Quản lý công việc',
    'QLCV - Dự án': 'Danh mục dự án trong hệ QLCV (liên kết 1-N với QLCV - Nhiệm vụ theo Tên dự án)',
    'QLCV - Nhiệm vụ': 'Nhiệm vụ theo dự án trong hệ QLCV',
    'Quản lý công việc': 'Bảng theo dõi đầu việc triển khai & vướng mắc',
    'Danh sách công việc': 'Bảng danh sách công việc đầu mối độc lập'
};
const QLCV_SYNC_REPORT_TABLE = 'QLCV - Đồng bộ báo cáo';
const QLCV_REMINDER_CONFIG_TABLE = 'QLCV - Cấu hình và Nhật ký nhắc việc';
const CACHE_TTL_MS = 30_000;
let cachedSnapshot = null;
let inFlightPromise = null;
function getLocalYmdWithOffset(offsetDays = 0) {
    const now = new Date();
    now.setDate(now.getDate() + offsetDays);
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}
function getTodayLocalYmd() {
    return getLocalYmdWithOffset(0);
}
function normalizeStatusCategory(status) {
    if (!status || !String(status).trim()) return 'empty';
    const s = String(status).trim();
    if (s === 'Hoàn thành' || s === 'Đã hoàn thành' || s === 'done') return 'completed';
    if (s === 'Đang làm' || s === 'Đang thực hiện' || s === 'Đang triển khai' || s === 'in_progress') {
        return 'in_progress';
    }
    if (s === 'Cần làm' || s === 'Chưa bắt đầu' || s === 'Chờ xử lý' || s === 'Lập kế hoạch' || s === 'todo') {
        return 'not_started';
    }
    return 'waiting_or_stalled';
}
function extractUserText(raw, userNameMap) {
    if (!raw) return '';
    if (Array.isArray(raw)) {
        return raw.map((item)=>extractUserText(item, userNameMap)).filter(Boolean).join(', ');
    }
    if (typeof raw === 'object') {
        const idKey = raw.id !== undefined && raw.id !== null ? String(raw.id) : '';
        const candidate = raw.name ?? raw.fullName ?? (idKey ? userNameMap?.get(idKey) : '') ?? '';
        return String(candidate).trim();
    }
    const s = String(raw).trim();
    if (!s) return '';
    return userNameMap?.get(s) ?? s;
}
function hasUnresolvedKanbanAssignee(rows) {
    for (const r of rows){
        const raw = r?.assignee_id;
        if (!raw) continue;
        if (Array.isArray(raw)) {
            for (const item of raw){
                if (typeof item === 'string' && item.trim()) return true;
                if (item && typeof item === 'object' && !item.name && item.id) return true;
            }
        } else if (typeof raw === 'string' && raw.trim()) {
            return true;
        } else if (typeof raw === 'object' && !raw.name && raw.id) {
            return true;
        }
    }
    return false;
}
function extractAssignee(row, tableName, userNameMap) {
    let raw = null;
    if (tableName === 'kanban_tasks') raw = row.assignee_id;
    else if (tableName === 'QLCV - Nhiệm vụ') raw = row['Người thực hiện'];
    else raw = row['Người phụ trách'];
    const text = extractUserText(raw, tableName === 'kanban_tasks' ? userNameMap : undefined);
    return text ? {
        assignee: text,
        isUnassigned: false
    } : {
        assignee: '(Chưa phân công)',
        isUnassigned: true
    };
}
function extractTitle(row, tableName) {
    if (tableName === 'kanban_tasks') return String(row.title ?? '').trim() || '(Chưa có tiêu đề)';
    if (tableName === 'QLCV - Dự án') return String(row['Tên dự án'] ?? '').trim() || '(Chưa có tên dự án)';
    if (tableName === 'QLCV - Nhiệm vụ') return String(row['Tên nhiệm vụ'] ?? '').trim() || '(Chưa có tên nhiệm vụ)';
    return String(row['Tên công việc'] ?? '').trim() || '(Chưa có tên công việc)';
}
function extractPriority(row, tableName) {
    if (tableName === 'kanban_tasks') return String(row.priority ?? '').trim() || '(Trống)';
    if (tableName === 'QLCV - Dự án' || tableName === 'QLCV - Nhiệm vụ') {
        return String(row['Mức ưu tiên'] ?? '').trim() || '(Trống)';
    }
    return String(row['Mức độ quan trọng'] ?? '').trim() || '(Trống)';
}
function parseIsoYmd(raw) {
    if (!raw) return null;
    const s = String(raw).trim();
    const match = s.match(/^(\d{4}-\d{2}-\d{2})/);
    return match ? match[1] : null;
}
function extractDeadline(row, tableName) {
    const raw = tableName === 'kanban_tasks' ? row.due_date : row.Deadline;
    return parseIsoYmd(raw);
}
function extractNote(row, tableName) {
    let raw = null;
    if (tableName === 'kanban_tasks') raw = row.waiting_note ?? row.description;
    else if (tableName === 'QLCV - Nhiệm vụ') raw = row['Rui-ro-ghi-chu'];
    else if (tableName === 'QLCV - Dự án') raw = row['Ghi chú'] ?? row['Mô tả'];
    else raw = row['Khó khăn/Vướng mắc'];
    if (!raw) return null;
    const s = String(raw).trim();
    return s || null;
}
function toBuckets(map) {
    return Array.from(map.entries()).map(([label, count])=>({
            label,
            count
        })).sort((a, b)=>b.count - a.count || a.label.localeCompare(b.label, 'vi'));
}
function unwrapApiResult(res) {
    if (!res || typeof res !== 'object') return {};
    if (res.result && typeof res.result === 'object') return res.result;
    if (res.data?.result && typeof res.data.result === 'object') return res.data.result;
    if (res.data && typeof res.data === 'object') return res.data;
    return res;
}
function assertApiOk(res, tableName) {
    if (!res || typeof res !== 'object') return;
    const status = res.statusCode ?? res.data?.code ?? res.code;
    if (typeof status === 'number' && status >= 400) {
        const msg = res.data?.message ?? res.message ?? `HTTP ${status}`;
        throw new Error(`Bảng "${tableName}": ${msg}`);
    }
    if (res.error) {
        throw new Error(`Bảng "${tableName}": ${String(res.error)}`);
    }
}
async function fetchAllRowsReadOnly(tableName) {
    const pageSize = 100;
    let offset = 0;
    const allRows = [];
    for(let guard = 0; guard < 10; guard += 1){
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$runtime$2f$apis$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["listRecordsAsync"])({
            path_param: {
                tableName
            },
            body: {
                limit: pageSize,
                offset,
                includeTotal: true
            }
        });
        assertApiOk(res, tableName);
        const payload = unwrapApiResult(res);
        const rawList = Array.isArray(payload.list) ? payload.list : Array.isArray(payload.items) ? payload.items : Array.isArray(res?.data) ? res.data : [];
        allRows.push(...rawList);
        const total = payload.total ?? payload.pageInfo?.totalRows;
        const hasNext = Boolean(payload.hasMore ?? payload.pageInfo?.hasNextPage);
        if (rawList.length < pageSize || typeof total === 'number' && allRows.length >= total || !hasNext && rawList.length === 0) {
            break;
        }
        if (!hasNext && typeof total !== 'number') {
            break;
        }
        offset += rawList.length;
    }
    return allRows;
}
function parseJsonArraySafe(raw) {
    if (Array.isArray(raw)) return raw;
    if (typeof raw === 'string' && raw.trim()) {
        try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch  {
            return [];
        }
    }
    return [];
}
async function fetchLatestSyncedReportSafe() {
    try {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$runtime$2f$apis$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["listRecordsAsync"])({
            path_param: {
                tableName: QLCV_SYNC_REPORT_TABLE
            },
            body: {
                limit: 5,
                offset: 0,
                sorts: [
                    {
                        fieldName: 'Ngày cập nhật',
                        direction: 'desc'
                    }
                ]
            }
        });
        assertApiOk(res, QLCV_SYNC_REPORT_TABLE);
        const payload = unwrapApiResult(res);
        const list = Array.isArray(payload.list) ? payload.list : Array.isArray(payload.items) ? payload.items : [];
        if (list.length === 0) return null;
        const row = list[0];
        return {
            recordId: String(row.id ?? ''),
            title: String(row['Tieu-de-bao-cao'] ?? 'Báo cáo đồng bộ QLCV'),
            refDateYmd: parseIsoYmd(row['Ngay-moc']),
            syncedAtIso: row['Thoi-diem-dong-bo'] ? String(row['Thoi-diem-dong-bo']) : row['Ngày cập nhật'] ?? null,
            syncStatus: String(row['Trang-thai-dong-bo'] ?? 'Đã đồng bộ'),
            totalProjects: Number(row['Tong-du-an'] ?? 0),
            totalTasks: Number(row['Tong-nhiem-vu'] ?? 0),
            completedCount: Number(row['Hoan-thanh'] ?? 0),
            inProgressCount: Number(row['Dang-thuc-hien'] ?? 0),
            notStartedCount: Number(row['Chua-bat-dau'] ?? 0),
            waitingOrStalledCount: Number(row['Tam-hoan-dinh-tre'] ?? 0),
            overdueCount: Number(row['Qua-han'] ?? 0),
            dueSoonCount: Number(row['Sap-den-han'] ?? 0),
            summaryText: String(row['Bao-cao-tong-hop'] ?? ''),
            memberProgress: parseJsonArraySafe(row['Tien-do-thanh-vien']),
            projectProgress: parseJsonArraySafe(row['Tien-do-du-an']),
            deadlineAlerts: parseJsonArraySafe(row['Danh-sach-canh-bao-han'])
        };
    } catch  {
        return null;
    }
}
async function fetchReminderRulesSafe() {
    try {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$runtime$2f$apis$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["listRecordsAsync"])({
            path_param: {
                tableName: QLCV_REMINDER_CONFIG_TABLE
            },
            body: {
                limit: 20,
                offset: 0,
                filters: [
                    {
                        fieldName: 'Loai-ban-ghi',
                        operator: 'eq',
                        value: 'Cấu hình lịch'
                    }
                ]
            }
        });
        assertApiOk(res, QLCV_REMINDER_CONFIG_TABLE);
        const payload = unwrapApiResult(res);
        const list = Array.isArray(payload.list) ? payload.list : Array.isArray(payload.items) ? payload.items : [];
        return list.map((row)=>({
                id: String(row.id ?? ''),
                key: String(row['Khoa-chong-trung'] ?? ''),
                batchType: String(row['Dot-nhac'] ?? ''),
                title: String(row['Ten-nhiem-vu'] ?? ''),
                runTime: String(row['Gio-chay-cau-hinh'] ?? ''),
                daysBefore: row['So-ngay-nhac-truoc'] !== null && row['So-ngay-nhac-truoc'] !== undefined ? Number(row['So-ngay-nhac-truoc']) : null,
                chatId: row['Chat-ID-dich'] ? String(row['Chat-ID-dich']) : null,
                isEnabled: Boolean(row['Kich-hoat']),
                sendStatus: String(row['Trang-thai-gui'] ?? 'Chờ xác nhận')
            }));
    } catch  {
        return [];
    }
}
async function runFreshSnapshotFetch() {
    const todayYmd = getTodayLocalYmd();
    const tomorrowYmd = getLocalYmdWithOffset(1);
    const userNameMap = new Map();
    // Truy vấn đồng thời 5 bảng chính + 2 bảng đồng bộ/cấu hình nhắc việc
    const [rawResults, latestSyncedReport, reminderRules] = await Promise.all([
        Promise.all(QLCV_SOURCE_TABLES.map(async (tableName)=>{
            try {
                const [countRes, rows] = await Promise.all([
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$runtime$2f$apis$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["countRecordsAsync"])({
                        path_param: {
                            tableName
                        }
                    }).catch(()=>null),
                    fetchAllRowsReadOnly(tableName)
                ]);
                const countPayload = unwrapApiResult(countRes);
                const countFromApi = typeof countPayload?.count === 'number' ? countPayload.count : null;
                return {
                    tableName,
                    rows,
                    countFromApi,
                    error: null
                };
            } catch (err) {
                return {
                    tableName,
                    rows: [],
                    countFromApi: null,
                    error: err?.message ? String(err.message) : 'Không thể truy vấn bảng từ RedAI Database'
                };
            }
        })),
        fetchLatestSyncedReportSafe(),
        fetchReminderRulesSafe()
    ]);
    // Chỉ gọi bảng users nếu kanban_tasks thực sự có assignee_id dạng ID chưa có tên
    const kanbanRaw = rawResults.find((r)=>r.tableName === 'kanban_tasks');
    if (kanbanRaw && !kanbanRaw.error && hasUnresolvedKanbanAssignee(kanbanRaw.rows)) {
        try {
            const users = await fetchAllRowsReadOnly('users');
            for (const u of users){
                if (u?.id && u?.name) {
                    userNameMap.set(String(u.id), String(u.name).trim());
                }
            }
        } catch  {
        // Không chặn hiển thị nếu users không truy cập được
        }
    }
    let rawProjectRows = [];
    const tableSummaries = rawResults.map(({ tableName, rows, countFromApi, error })=>{
        const recordKind = tableName === 'QLCV - Dự án' ? 'project' : 'task';
        if (error) {
            return {
                tableName,
                recordKind,
                description: SOURCE_DESCRIPTIONS[tableName],
                countFromApi: null,
                loadedCount: 0,
                error,
                completedCount: 0,
                inProgressCount: 0,
                notStartedCount: 0,
                waitingOrStalledCount: 0,
                emptyStatusCount: 0,
                missingPriorityCount: 0,
                overdueCount: 0,
                dueTodayCount: 0,
                dueTomorrowCount: 0,
                noDeadlineCount: 0,
                unassignedCount: 0,
                byStatus: [],
                byPriority: [],
                byAssignee: [],
                records: []
            };
        }
        if (tableName === 'QLCV - Dự án') {
            rawProjectRows = rows;
        }
        const statusMap = new Map();
        const priorityMap = new Map();
        const assigneeMap = new Map();
        let completedCount = 0;
        let inProgressCount = 0;
        let notStartedCount = 0;
        let waitingOrStalledCount = 0;
        let emptyStatusCount = 0;
        let missingPriorityCount = 0;
        let overdueCount = 0;
        let dueTodayCount = 0;
        let dueTomorrowCount = 0;
        let noDeadlineCount = 0;
        let unassignedCount = 0;
        const normalized = rows.map((row)=>{
            const rawStatusVal = tableName === 'kanban_tasks' ? row.status : row['Trạng thái'];
            const rawStatus = rawStatusVal && String(rawStatusVal).trim() ? String(rawStatusVal).trim() : '(Trống)';
            const category = normalizeStatusCategory(rawStatusVal);
            if (category === 'completed') completedCount += 1;
            else if (category === 'in_progress') inProgressCount += 1;
            else if (category === 'not_started') notStartedCount += 1;
            else if (category === 'waiting_or_stalled') waitingOrStalledCount += 1;
            else emptyStatusCount += 1;
            const priority = extractPriority(row, tableName);
            if (priority === '(Trống)') missingPriorityCount += 1;
            const { assignee, isUnassigned } = extractAssignee(row, tableName, userNameMap);
            if (isUnassigned) unassignedCount += 1;
            const deadline = extractDeadline(row, tableName);
            if (!deadline) noDeadlineCount += 1;
            const isOpen = category !== 'completed';
            const isOverdue = Boolean(deadline && deadline < todayYmd && isOpen);
            const isDueToday = Boolean(deadline && deadline === todayYmd && isOpen);
            const isDueTomorrow = Boolean(deadline && deadline === tomorrowYmd && isOpen);
            if (isOverdue) overdueCount += 1;
            if (isDueToday) dueTodayCount += 1;
            if (isDueTomorrow) dueTomorrowCount += 1;
            statusMap.set(rawStatus, (statusMap.get(rawStatus) ?? 0) + 1);
            priorityMap.set(priority, (priorityMap.get(priority) ?? 0) + 1);
            assigneeMap.set(assignee, (assigneeMap.get(assignee) ?? 0) + 1);
            const rawProgress = row['Tien-do-percent'];
            const progressNum = rawProgress !== null && rawProgress !== undefined && rawProgress !== '' ? Number(rawProgress) : null;
            return {
                id: String(row.id ?? ''),
                sourceTable: tableName,
                recordKind,
                title: extractTitle(row, tableName),
                rawStatus,
                category,
                priority,
                assignee,
                isUnassigned,
                deadline,
                isOverdue,
                isDueToday,
                isDueTomorrow,
                progressPercent: Number.isFinite(progressNum) ? progressNum : null,
                projectName: tableName === 'QLCV - Nhiệm vụ' && row['Dự án'] ? String(row['Dự án']).trim() : null,
                note: extractNote(row, tableName),
                timeUrgency: row['Mức độ thời gian'] ? String(row['Mức độ thời gian']).trim() : null
            };
        });
        return {
            tableName,
            recordKind,
            description: SOURCE_DESCRIPTIONS[tableName],
            countFromApi,
            loadedCount: normalized.length,
            error: null,
            completedCount,
            inProgressCount,
            notStartedCount,
            waitingOrStalledCount,
            emptyStatusCount,
            missingPriorityCount,
            overdueCount,
            dueTodayCount,
            dueTomorrowCount,
            noDeadlineCount,
            unassignedCount,
            byStatus: toBuckets(statusMap),
            byPriority: toBuckets(priorityMap),
            byAssignee: toBuckets(assigneeMap),
            records: normalized
        };
    });
    const taskSummary = tableSummaries.find((t)=>t.tableName === 'QLCV - Nhiệm vụ');
    const qlcvTasks = taskSummary?.records ?? [];
    const projects = rawProjectRows.map((p)=>{
        const projectName = String(p['Tên dự án'] ?? '').trim() || '(Chưa có tên dự án)';
        const linkedTasks = qlcvTasks.filter((t)=>t.projectName === projectName);
        const rawPct = p['Tien-do-percent'];
        const pctNum = rawPct !== null && rawPct !== undefined && rawPct !== '' ? Number(rawPct) : null;
        const ownerText = extractUserText(p['Người phụ trách']) || '(Chưa phân công)';
        const statusText = p['Trạng thái'] && String(p['Trạng thái']).trim() ? String(p['Trạng thái']).trim() : '(Trống)';
        const deadlineYmd = parseIsoYmd(p.Deadline);
        const statusCat = normalizeStatusCategory(statusText === '(Trống)' ? '' : statusText);
        const completedTaskCount = linkedTasks.filter((t)=>t.category === 'completed').length;
        const calculatedProgressPercent = linkedTasks.length > 0 ? Math.round(completedTaskCount / linkedTasks.length * 100) : 0;
        return {
            projectId: String(p.id ?? ''),
            projectName,
            projectCode: p['Mã dự án'] ? String(p['Mã dự án']) : null,
            status: statusText,
            priority: p['Mức ưu tiên'] && String(p['Mức ưu tiên']).trim() ? String(p['Mức ưu tiên']).trim() : '(Trống)',
            owner: ownerText,
            startDate: parseIsoYmd(p['Ngày bắt đầu']),
            deadline: deadlineYmd,
            isOverdue: Boolean(deadlineYmd && deadlineYmd < todayYmd && statusCat !== 'completed'),
            recordedProgressPercent: Number.isFinite(pctNum) ? pctNum : null,
            calculatedProgressPercent,
            linkedTaskCount: linkedTasks.length,
            completedTaskCount,
            inProgressTaskCount: linkedTasks.filter((t)=>t.category === 'in_progress').length,
            stalledTaskCount: linkedTasks.filter((t)=>t.category === 'waiting_or_stalled').length,
            pendingTaskCount: linkedTasks.filter((t)=>t.category === 'not_started').length,
            overdueTaskCount: linkedTasks.filter((t)=>t.isOverdue).length,
            unassignedTaskCount: linkedTasks.filter((t)=>t.isUnassigned).length,
            linkedTasks
        };
    });
    // Thống kê tiến độ theo từng thành viên trên 4 bảng công việc
    const memberAcc = new Map();
    for (const tbl of tableSummaries){
        if (tbl.recordKind !== 'task') continue;
        for (const r of tbl.records){
            const names = r.isUnassigned ? [
                '(Chưa phân công)'
            ] : r.assignee.split(',').map((x)=>x.trim()).filter(Boolean);
            for (const member of names){
                if (!memberAcc.has(member)) {
                    memberAcc.set(member, {
                        member,
                        totalTasks: 0,
                        completedCount: 0,
                        inProgressCount: 0,
                        notStartedCount: 0,
                        waitingOrStalledCount: 0,
                        overdueCount: 0,
                        dueTodayCount: 0,
                        dueTomorrowCount: 0,
                        completionPercent: 0,
                        sourceTables: [],
                        tableSet: new Set()
                    });
                }
                const entry = memberAcc.get(member);
                entry.totalTasks += 1;
                entry.tableSet.add(tbl.tableName);
                if (r.category === 'completed') entry.completedCount += 1;
                else if (r.category === 'in_progress') entry.inProgressCount += 1;
                else if (r.category === 'not_started') entry.notStartedCount += 1;
                else if (r.category === 'waiting_or_stalled') entry.waitingOrStalledCount += 1;
                if (r.isOverdue) entry.overdueCount += 1;
                if (r.isDueToday) entry.dueTodayCount += 1;
                if (r.isDueTomorrow) entry.dueTomorrowCount += 1;
            }
        }
    }
    const memberProgress = Array.from(memberAcc.values()).map(({ tableSet, ...rest })=>({
            ...rest,
            completionPercent: rest.totalTasks > 0 ? Math.round(rest.completedCount / rest.totalTasks * 100) : 0,
            sourceTables: Array.from(tableSet)
        })).sort((a, b)=>{
        if (a.member === '(Chưa phân công)') return 1;
        if (b.member === '(Chưa phân công)') return -1;
        return b.totalTasks - a.totalTasks || a.member.localeCompare(b.member, 'vi');
    });
    // Kiểm tra trùng lặp chỉ đọc giữa các bảng (không tự ý hợp nhất)
    const idOccurrences = new Map();
    const titleOccurrences = new Map();
    for (const tbl of tableSummaries){
        for (const r of tbl.records){
            if (r.id) {
                if (!idOccurrences.has(r.id)) idOccurrences.set(r.id, new Set());
                idOccurrences.get(r.id).add(tbl.tableName);
            }
            const normTitle = r.title.trim().toLowerCase();
            if (normTitle && !normTitle.startsWith('(chưa có')) {
                if (!titleOccurrences.has(normTitle)) titleOccurrences.set(normTitle, new Set());
                titleOccurrences.get(normTitle).add(tbl.tableName);
            }
        }
    }
    const duplicateIdExamples = Array.from(idOccurrences.entries()).filter(([, set])=>set.size > 1).map(([id])=>id);
    const duplicateTitleExamples = Array.from(titleOccurrences.entries()).filter(([, set])=>set.size > 1).map(([title])=>title);
    const attentionRecords = [];
    const overdueRecords = [];
    const dueTodayRecords = [];
    const dueTomorrowRecords = [];
    for (const tbl of tableSummaries){
        if (tbl.tableName === 'QLCV - Dự án') continue;
        for (const r of tbl.records){
            if (r.isOverdue) overdueRecords.push(r);
            if (r.isDueToday) dueTodayRecords.push(r);
            if (r.isDueTomorrow) dueTomorrowRecords.push(r);
            if (r.isOverdue || r.isDueToday || r.isDueTomorrow || r.category === 'waiting_or_stalled' || r.isUnassigned || Boolean(r.note)) {
                attentionRecords.push(r);
            }
        }
    }
    const upcomingDeadlineRecords = [
        ...overdueRecords,
        ...dueTodayRecords,
        ...dueTomorrowRecords
    ];
    const projectTbl = tableSummaries.find((t)=>t.tableName === 'QLCV - Dự án');
    const totalProjectsCount = projectTbl?.loadedCount ?? 0;
    const totalTaskRecordsAcross4Tables = tableSummaries.filter((t)=>t.recordKind === 'task').reduce((acc, t)=>acc + t.loadedCount, 0);
    const totalRecordsAll5Tables = totalProjectsCount + totalTaskRecordsAcross4Tables;
    return {
        fetchedAtIso: new Date().toISOString(),
        todayYmd,
        tomorrowYmd,
        totalRecordsAll5Tables,
        totalProjectsCount,
        totalTaskRecordsAcross4Tables,
        tables: tableSummaries,
        projects,
        memberProgress,
        overdueRecords,
        dueTodayRecords,
        dueTomorrowRecords,
        upcomingDeadlineRecords,
        attentionRecords,
        latestSyncedReport,
        reminderRules,
        duplicateAudit: {
            duplicateIdCount: duplicateIdExamples.length,
            duplicateTitleCount: duplicateTitleExamples.length,
            duplicateIdExamples: duplicateIdExamples.slice(0, 5),
            duplicateTitleExamples: duplicateTitleExamples.slice(0, 5)
        },
        hasAnyError: tableSummaries.some((t)=>Boolean(t.error))
    };
}
async function fetchTeamSummarySnapshot(options = {}) {
    const { forceRefresh = false } = options;
    if (!forceRefresh && cachedSnapshot && Date.now() - cachedSnapshot.timestampMs < CACHE_TTL_MS) {
        return {
            ...cachedSnapshot.data,
            fromCache: true
        };
    }
    if (inFlightPromise) {
        return inFlightPromise;
    }
    inFlightPromise = runFreshSnapshotFetch().then((snapshot)=>{
        if (!snapshot.hasAnyError) {
            cachedSnapshot = {
                data: snapshot,
                timestampMs: Date.now()
            };
        }
        return snapshot;
    }).finally(()=>{
        inFlightPromise = null;
    });
    return inFlightPromise;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_03-d4mh._.js.map