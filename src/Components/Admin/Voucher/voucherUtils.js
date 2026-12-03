import apiClient from '../../../utils/apiClient';
import { API_BASE_URL } from '../../../utils/api';

// ==========================================
// API DÙNG CHUNG
// ==========================================

export const base = '/admin';

export const request = apiClient;

// ==========================================
// TRẠNG THÁI VOUCHER
// ==========================================

export const statuses = {
    AVAILABLE: ['Có thể sử dụng', 'green'],
    RESERVED: ['Đang giữ chỗ', 'blue'],
    USED: ['Đã sử dụng', 'purple'],
    EXPIRED: ['Hết hạn', 'slate'],
    REVOKED: ['Đã thu hồi', 'red'],
    APPLIED: ['Đã áp dụng', 'emerald'],
    CANCELED: ['Đã hủy', 'rose'],
};

export const colors = {
    green: 'bg-green-50 text-green-700',
    blue: 'bg-blue-50 text-blue-700',
    purple: 'bg-purple-50 text-purple-700',
    slate: 'bg-slate-100 text-slate-600',
    red: 'bg-red-50 text-red-700',
    emerald: 'bg-emerald-50 text-emerald-700',
    rose: 'bg-rose-50 text-rose-700',
};

// ==========================================
// CSS DÙNG CHUNG
// ==========================================

export const input =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100';

export const btn =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50';

export const primary =
    `${btn} border-orange-600 bg-orange-600 text-white hover:bg-orange-700`;

// ==========================================
// ĐỊNH DẠNG TIỀN TỆ
// ==========================================

export const money = (n) =>
    n == null
        ? '—'
        : Number(n).toLocaleString('vi-VN') + ' ₫';

// ==========================================
// XỬ LÝ THÔNG BÁO LỖI
// ==========================================

export const err = (error) =>
    error.response?.data?.message ||
    error.message ||
    'Có lỗi xảy ra';

// ==========================================
// CHUẨN HÓA DỮ LIỆU DANH SÁCH
// ==========================================

export const list = (response) => {
    const data = response.data?.data ?? response.data;

    if (!Array.isArray(data)) {
        throw new Error(
            'Dữ liệu danh sách không hợp lệ'
        );
    }

    return data;
};

// ==========================================
// LẤY DỊCH VỤ CỦA VOUCHER
// ==========================================

export const servicesOf = (voucher) =>
    voucher?.serviceVoucher ??
    voucher?.ServiceVoucher ??
    [];

// ==========================================
// LẤY TOÀN BỘ KHUYẾN MÃI
// ==========================================

export async function allPromotions(signal) {
    const first = await apiClient.get('/admin/promotions', {
        params: {
            pageNo: 1,
        },
        signal,
    });

    const result = [...list(first)];

    const pages = Number(first.data?.total_page) || 1;

    for (let page = 2; page <= pages; page++) {
        const response = await apiClient.get('/admin/promotions', {
            params: {
                pageNo: page,
            },
            signal,
        });

        result.push(...list(response));
    }

    return result;
}

export { API_BASE_URL };