import React from 'react';
import { Users, Search, X, RefreshCw } from 'lucide-react';
import { STATUS } from './customerUtils ';
export default function CustomerToolbar({
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    statuses,
    loading,
    setRefresh,
}) {
    return (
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
    );
}
