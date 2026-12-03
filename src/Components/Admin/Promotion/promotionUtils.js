export const URL = '/admin/promotions';

export const API = {
    create: '/admin/promotion',
    status: '/admin/status/promotion',
    services: '/service/all/',
    update: '/admin/promotion',
    remove: (id) => `/admin/promotion/id=${encodeURIComponent(id)}`,
};

// ==========================================
// ĐỊNH DẠNG TIỀN TỆ
// ==========================================

export const money = (n) =>
    n == null
        ? '—'
        : Number(n).toLocaleString('vi-VN') + ' ₫';

// ==========================================
// TRẠNG THÁI KHUYẾN MÃI
// ==========================================

export const statuses = {
    ACTIVE: 'Đang áp dụng',
    DRAFT: 'Sắp diễn ra',
    PAUSED: 'Tạm dừng',
    EXPIRED: 'Hết hạn',
    CANCELED: 'Đã hủy',
};

export const statusColors = {
    ACTIVE: 'bg-green-50 text-green-700',
    DRAFT: 'bg-blue-50 text-blue-700',
    PAUSED: 'bg-yellow-50 text-yellow-700',
    EXPIRED: 'bg-slate-100 text-slate-600',
    CANCELED: 'bg-red-50 text-red-700',
};

// ==========================================
// CSS DÙNG CHUNG
// ==========================================

export const input =
    'w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100';

export const button =
    'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50';

// ==========================================
// ĐỊNH DẠNG NGÀY THÁNG
// ==========================================

export const dateInput = (s) =>
    s?.includes('/')
        ? s.split('/').reverse().join('-')
        : s || '';

export const dateApi = (s) => s;

// ==========================================
// XỬ LÝ THÔNG BÁO LỖI
// ==========================================

export const errorText = (error) =>
    error.response?.data?.message ||
    error.message ||
    'Có lỗi xảy ra';

// ==========================================
// CÁC TRƯỜNG NHẬP KHUYẾN MÃI
// ==========================================

export const fields = [
    ['discountValue', 'Mức giảm (%)', 1, 100],
    ['maxDiscount', 'Giảm tối đa (₫)', 0],
    ['minOrderValue', 'Đơn tối thiểu (₫)', 0],
    ['totalQuantity', 'Tổng số lượng', 1],
];