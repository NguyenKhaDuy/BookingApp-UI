import getCookie from '../../../utils/getToken';
import { API_BASE_URL } from '../../../utils/api';
export const URL = `${API_BASE_URL}/admin/promotions`;
// Điều chỉnh theo Controller và Request DTO thực tế.
export const API = {
    create: `${API_BASE_URL}/admin/promotion`,
    status: `${API_BASE_URL}/admin/status/promotion`,
    services: `${API_BASE_URL}/service/all/`,
    update: `${API_BASE_URL}/admin/promotion`,
    remove: (id) => `${API_BASE_URL}/admin/promotion/id=${encodeURIComponent(id)}`,
};
export const headers = () => ({ Authorization: `Bearer ${getCookie('token')}` });
export const money = (n) => (n == null ? '—' : Number(n).toLocaleString('vi-VN') + ' ₫');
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
export const input =
    'w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100';
export const button =
    'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50';
export const dateInput = (s) => (s?.includes('/') ? s.split('/').reverse().join('-') : s || '');
// LocalDate trong JSON mặc định dùng ISO; đổi nếu backend có @JsonFormat dd/MM/yyyy.
export const dateApi = (s) => s;
export const errorText = (e) => e.response?.data?.message || e.message || 'Có lỗi xảy ra';
export const fields = [
    ['discountValue', 'Mức giảm (%)', 1, 100],
    ['maxDiscount', 'Giảm tối đa (₫)', 0],
    ['minOrderValue', 'Đơn tối thiểu (₫)', 0],
    ['totalQuantity', 'Tổng số lượng', 1],
];
