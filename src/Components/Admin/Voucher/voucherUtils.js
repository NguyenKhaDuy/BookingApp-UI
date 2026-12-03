import axios from 'axios';
import getCookie from '../../../utils/getToken';
import { API_BASE_URL } from '../../../utils/api';
export const base = `${API_BASE_URL}/admin`;
export const request = axios.create({ timeout: 15000 });
request.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${getCookie('token')}`;
    return config;
});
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
export const input =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100';
export const btn =
    'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50';
export const primary = `${btn} border-orange-600 bg-orange-600 text-white hover:bg-orange-700`;
export const money = (n) => (n == null ? '—' : Number(n).toLocaleString('vi-VN') + ' ₫');
export const err = (e) => e.response?.data?.message || e.message || 'Có lỗi xảy ra';
export const list = (r) => {
    const a = r.data?.data ?? r.data;
    if (!Array.isArray(a)) throw new Error('Dữ liệu danh sách không hợp lệ');
    return a;
};
export const servicesOf = (v) => v?.serviceVoucher ?? v?.ServiceVoucher ?? [];
export async function allPromotions(signal) {
    const first = await request.get(`${base}/promotions`, { params: { pageNo: 1 }, signal });
    const result = list(first);
    const pages = Number(first.data?.total_page || 1);
    for (let p = 2; p <= pages; p++) {
        result.push(...list(await request.get(`${base}/promotions`, { params: { pageNo: p }, signal })));
    }
    return result;
}
export { API_BASE_URL };
