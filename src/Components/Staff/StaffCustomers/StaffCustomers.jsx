import React, { useState, useEffect, useCallback } from 'react';
import {
    Users,
    UserCheck,
    UserX,
    Search,
    RefreshCw,
    Eye,
    X,
    ChevronLeft,
    ChevronRight,
    Mail,
    Phone,
    Loader2,
    AlertCircle,
    UserRound,
    Layers,


} from 'lucide-react';
import getCookie from '../../../utils/getToken';
import avatarDefault from '../../../assets/default-avatar.jpg';
import { API_BASE_URL } from '../../../utils/api';

const STATUS = {
    ACTIVE: { label: 'Đang hoạt động', style: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
    INACTIVE: { label: 'Không hoạt động', style: 'bg-slate-100 text-slate-600 border-slate-200' },
    LOCKED: { label: 'Bị khóa', style: 'bg-red-50 text-red-700 border-red-100' },
    SUSPENDED: { label: 'Tạm dừng', style: 'bg-amber-50 text-amber-700 border-amber-100' },
};
const getStatus = (customer) => customer?.statusAccount ?? customer?.status_account ?? null;

function StatusBadge({ status }) {
    const item = STATUS[status] || {
        label: status || 'Chưa xác định',
        style: 'bg-slate-100 text-slate-500 border-slate-200',
    };
    return (
        <span
            className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-semibold ${item.style}`}
        >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
            <span className="break-words">{item.label}</span>
        </span>
    );
}

function Avatar({ customer, large = false }) {
    const raw = customer?.avatarBase64;
    const src = raw ? (/^(data:|https?:)/i.test(raw) ? raw : `data:image/jpeg;base64,${raw}`) : avatarDefault;
    return (
        <img
            src={src}
            alt={customer?.full_name || 'Khách hàng'}
            onError={(e) => {
                if (e.currentTarget.getAttribute('src') !== avatarDefault) e.currentTarget.src = avatarDefault;
            }}
            className={`${large ? 'h-20 w-20' : 'h-10 w-10'} shrink-0 rounded-full border border-slate-200 object-cover`}
        />
    );
}

async function request(path, token, signal) {
    const res = await fetch(`${API_BASE_URL}${path}`, { headers: { Authorization: `Bearer ${token}` }, signal });
    const json = await res.json();
    if (!res.ok) throw new Error(json?.message || `HTTP ${res.status}`);
    return json;
}

function CustomerStats({ customers, totalPages }) {
    const active = customers.filter((c) => getStatus(c) === 'ACTIVE').length;
    const items = [
        ['Khách hàng trên trang', customers.length, Users, 'bg-blue-50 text-blue-600'],
        ['Đang hoạt động', active, UserCheck, 'bg-emerald-50 text-emerald-600'],
        ['Trạng thái khác', customers.length - active, UserX, 'bg-red-50 text-red-500'],
        ['Tổng số trang', totalPages, Layers, 'bg-orange-50 text-orange-600'],
    ];
    return (
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {items.map(([label, value, Icon, color]) => (
                <div
                    key={label}
                    className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                    <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">{label}</p>
                        <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
                    </div>
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
                        <Icon size={20} />
                    </div>
                </div>
            ))}
        </div>
    );
}

function DetailModal({ detail, loading, error, onClose }) {
    useEffect(() => {
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const key = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', key);
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener('keydown', key);
        };
    }, [onClose]);
    const fields = detail
        ? [
              ['Email', detail.email],
              ['Số điện thoại', detail.phone_number],
              ['Giới tính', { MALE: 'Nam', FEMALE: 'Nữ', OTHER: 'Khác' }[detail.gender] || detail.gender],
              ['Ngày sinh', detail.dob],
              ['Địa chỉ', detail.address],
              ['Vai trò', detail.roleDTOS?.map((r) => r.role_name).join(', ')],
              ['Ngày tạo', detail.created_at],
              ['Ngày cập nhật', detail.updated_at],
          ]
        : [];
    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Chi tiết khách hàng"
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[90vh] w-full min-w-0 max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 p-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                            <UserRound size={22} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">Chi tiết khách hàng</h2>
                            <p className="text-xs text-slate-500">Thông tin hồ sơ và tài khoản</p>
                        </div>
                    </div>
                    <button
                        aria-label="Đóng"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="min-h-0 overflow-y-auto p-4 sm:p-5">
                    {loading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="animate-spin text-orange-500" />
                        </div>
                    ) : error ? (
                        <p className="break-words rounded-xl bg-red-50 p-4 text-sm text-red-600">{error}</p>
                    ) : (
                        detail && (
                            <>
                                <div className="mb-4 flex flex-wrap items-center gap-4 rounded-xl border border-orange-100 bg-orange-50 p-4">
                                    <Avatar customer={detail} large />
                                    <div className="min-w-0 flex-1">
                                        <h3 className="break-words text-xl font-bold text-slate-900">
                                            {detail.full_name}
                                        </h3>
                                        <p className="my-1 break-all text-xs text-slate-500">ID: {detail.id_user}</p>
                                        <StatusBadge status={getStatus(detail)} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {fields.map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="min-w-0 rounded-xl border border-slate-100 bg-slate-50 p-3"
                                        >
                                            <p className="text-xs text-slate-500">{label}</p>
                                            <p
                                                className="mt-1 break-words text-sm font-semibold text-slate-800"
                                                style={{ overflowWrap: 'anywhere' }}
                                            >
                                                {value || 'Chưa cập nhật'}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )
                    )}
                </div>
                <div className="flex shrink-0 justify-end border-t border-slate-100 bg-slate-50 p-4">
                    <button
                        onClick={onClose}
                        className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                    >
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function StaffCustomer() {
    const token = getCookie('token');
    const [customers, setCustomers] = useState([]);
    const statuses = Object.keys(STATUS);
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refresh, setRefresh] = useState(0);
    const [selected, setSelected] = useState(null);
    const [detail, setDetail] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [detailError, setDetailError] = useState('');
    const closeDetail = useCallback(() => setSelected(null), []);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError('');
        request(`/admin/customers/?pageNo=${currentPage}`, token, controller.signal)
            .then((json) => {
                if (controller.signal.aborted) return;
                const pages = Math.max(0, Number(json.total_page) || 0);
                setTotalPages(pages);
                if (currentPage > Math.max(1, pages)) {
                    setCurrentPage(Math.max(1, pages));
                    return;
                }
                setCustomers(Array.isArray(json.data) ? json.data : []);
            })
            .catch((e) => {
                if (!controller.signal.aborted) setError(e.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [currentPage, token, refresh]);

    useEffect(() => {
        if (!selected) return;
        const controller = new AbortController();
        setDetail(selected);
        setDetailError('');
        setLoadingDetail(true);
        request(`/admin/customer/id=${encodeURIComponent(selected.id_user)}`, token, controller.signal)
            .then((json) => {
                if (!controller.signal.aborted) setDetail({ ...selected, ...json.data });
            })
            .catch((e) => {
                if (!controller.signal.aborted) setDetailError(e.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoadingDetail(false);
            });
        return () => controller.abort();
    }, [selected, token]);

    const filtered = customers.filter((c) => {
        const q = query.trim().toLowerCase();
        return (
            [c.id_user, c.full_name, c.email, c.phone_number].some((v) =>
                String(v ?? '')
                    .toLowerCase()
                    .includes(q),
            ) &&
            (statusFilter === 'ALL' || getStatus(c) === statusFilter)
        );
    });
    const pages = [...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages])]
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);
    const pageButton =
        'rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-600 hover:bg-orange-50 disabled:opacity-40';

    return (
        <div className="min-h-screen w-full min-w-0 max-w-full bg-slate-50 p-3 font-sans sm:p-5">
            <header className="mb-5">
                <p className="mb-2 text-xs font-medium text-slate-400">
                    Quản trị hệ thống / Người dùng / <span className="text-orange-600">Khách hàng</span>
                </p>
                <h1 className="text-2xl font-bold text-slate-900">Quản lý khách hàng</h1>
                <p className="mt-1 text-sm text-slate-500">
                    Theo dõi hồ sơ và trạng thái tài khoản khách hàng KingTech.
                </p>
            </header>
            <CustomerStats customers={customers} totalPages={totalPages} />
            <section className="mt-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-orange-50 p-2.5 text-orange-600">
                            <Users size={22} />
                        </div>
                        <div>
                            <h2 className="font-bold text-slate-900">Danh sách khách hàng</h2>
                            <p className="text-xs text-slate-500">Quản lý thông tin tài khoản</p>
                        </div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <div className="relative min-w-0 flex-1 basis-48">
                            <Search size={17} className="absolute left-3 top-3 text-slate-400" />
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Tìm tên, email, số điện thoại..."
                                className="w-full min-w-0 rounded-xl border border-slate-200 py-2.5 pl-9 pr-9 text-sm outline-none focus:border-orange-400"
                            />
                            {query && (
                                <button
                                    aria-label="Xóa tìm kiếm"
                                    onClick={() => setQuery('')}
                                    className="absolute right-3 top-3 text-slate-400"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="max-w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600"
                        >
                            <option value="ALL">Tất cả trạng thái</option>
                            {statuses.map((s) => (
                                <option key={s} value={s}>
                                    {STATUS[s].label}
                                </option>
                            ))}
                        </select>
                        <button
                            disabled={loading}
                            onClick={() => setRefresh((v) => v + 1)}
                            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        >
                            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                            Làm mới
                        </button>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">Tìm kiếm và lọc trên trang hiện tại.</p>
                </div>
                {error ? (
                    <div className="m-4 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                        <AlertCircle size={18} className="shrink-0" />
                        <span className="min-w-0 flex-1 break-words">{error}</span>
                        <button onClick={() => setRefresh((v) => v + 1)} className="shrink-0 font-semibold underline">
                            Thử lại
                        </button>
                    </div>
                ) : null}
                <div className="w-full min-w-0 overflow-x-auto">
                    <table className="w-full min-w-[620px] table-fixed text-left text-sm">
                        <colgroup>
                            <col style={{ width: '30%' }} />
                            <col style={{ width: '30%' }} />
                            <col style={{ width: '23%' }} />
                            <col style={{ width: '17%' }} />
                        </colgroup>
                        <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                            <tr>
                                {['Khách hàng', 'Liên hệ', 'Trạng thái tài khoản', 'Thao tác'].map((label) => (
                                    <th key={label} className="px-3 py-3">
                                        {label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={4} className="py-14 text-center text-slate-500">
                                        <Loader2 className="mx-auto mb-2 animate-spin text-orange-500" />
                                        Đang tải khách hàng...
                                    </td>
                                </tr>
                            ) : !filtered.length ? (
                                <tr>
                                    <td colSpan={4} className="py-14 text-center text-slate-500">
                                        <Users className="mx-auto mb-2 text-slate-300" size={32} />
                                        Không tìm thấy khách hàng
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((c) => (
                                    <tr key={c.id_user} className="hover:bg-orange-50/30">
                                        <td className="px-3 py-3">
                                            <div className="flex min-w-0 items-center gap-2.5">
                                                <Avatar customer={c} />
                                                <div className="min-w-0">
                                                    <p className="break-words font-semibold text-slate-800">
                                                        {c.full_name || '---'}
                                                    </p>
                                                    <p
                                                        title={c.id_user}
                                                        className="mt-1 truncate text-xs text-slate-400"
                                                    >
                                                        {c.id_user}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <div className="flex items-start gap-1.5 text-slate-600">
                                                <Mail size={14} className="mt-0.5 shrink-0 text-slate-400" />
                                                <span className="min-w-0 break-all">{c.email || '---'}</span>
                                            </div>
                                            <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                                                <Phone size={13} className="shrink-0 text-slate-400" />
                                                <span className="break-all">{c.phone_number || '---'}</span>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <StatusBadge status={getStatus(c)} />
                                        </td>
                                        <td className="px-3 py-3">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <button
                                                    title="Xem chi tiết"
                                                    aria-label="Xem chi tiết"
                                                    onClick={() => {
                                                        setDetail(c);
                                                        setDetailError('');
                                                        setLoadingDetail(true);
                                                        setSelected(c);
                                                    }}
                                                    className="rounded-lg bg-orange-50 p-2 text-orange-600 hover:bg-orange-100"
                                                >
                                                    <Eye size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 p-4">
                    <p className="text-xs text-slate-500">
                        Hiển thị <strong>{filtered.length}</strong> khách hàng · Trang {totalPages ? currentPage : 0}/
                        {totalPages}
                    </p>
                    <div className="flex flex-wrap items-center gap-1">
                        <button
                            aria-label="Trang trước"
                            disabled={loading || currentPage <= 1}
                            onClick={() => setCurrentPage((p) => p - 1)}
                            className={pageButton}
                        >
                            <ChevronLeft size={17} />
                        </button>
                        {pages.map((p, i) => (
                            <React.Fragment key={p}>
                                {i > 0 && p - pages[i - 1] > 1 && <span className="px-1 text-slate-400">…</span>}
                                <button
                                    disabled={loading}
                                    onClick={() => setCurrentPage(p)}
                                    className={
                                        p === currentPage
                                            ? 'rounded-lg bg-orange-600 px-3 py-1.5 text-sm font-semibold text-white'
                                            : pageButton
                                    }
                                >
                                    {p}
                                </button>
                            </React.Fragment>
                        ))}
                        <button
                            aria-label="Trang sau"
                            disabled={loading || currentPage >= totalPages}
                            onClick={() => setCurrentPage((p) => p + 1)}
                            className={pageButton}
                        >
                            <ChevronRight size={17} />
                        </button>
                    </div>
                </footer>
            </section>
            {selected && (
                <DetailModal detail={detail} loading={loadingDetail} error={detailError} onClose={closeDetail} />
            )}
        </div>
    );
}
