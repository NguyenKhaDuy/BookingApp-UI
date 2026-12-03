import { API_BASE_URL } from '../../../../utils/api';

export const STATUS = {
    ACTIVE: { label: 'Đang hoạt động', style: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
    INACTIVE: { label: 'Không hoạt động', style: 'bg-slate-100 text-slate-600 border-slate-200' },
    LOCKED: { label: 'Bị khóa', style: 'bg-red-50 text-red-700 border-red-100' },
    SUSPENDED: { label: 'Tạm dừng', style: 'bg-amber-50 text-amber-700 border-amber-100' },
};
export const getStatus = (customer) => customer?.statusAccount ?? customer?.status_account ?? null;

export async function request(path, token, signal) {
    const res = await fetch(`${API_BASE_URL}${path}`, { headers: { Authorization: `Bearer ${token}` }, signal });
    const json = await res.json();
    if (!res.ok) throw new Error(json?.message || `HTTP ${res.status}`);
    return json;
}
