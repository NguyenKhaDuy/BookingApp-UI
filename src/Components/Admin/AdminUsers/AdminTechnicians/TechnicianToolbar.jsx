import { Search, RefreshCw } from 'lucide-react';
import { ACCOUNT } from './technicianUtils.js';

export default function TechnicianToolbar({
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    accountStatuses,
    loading,
    fetchTechnicians,
    currentPage,
}) {
    return (
        <div className="border-b border-slate-100 p-4">
            <h2 className="font-bold text-slate-800">Danh sách kỹ thuật viên</h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
                <div className="relative min-w-0 flex-1 basis-48">
                    <Search size={17} className="absolute left-3 top-3 text-slate-400" />
                    <input
                        className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-orange-400"
                        placeholder="Tìm thợ, email, SĐT, nhân viên..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                <select
                    aria-label="Lọc trạng thái tài khoản"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="max-w-full rounded-lg border border-slate-200 bg-white p-2.5 text-sm"
                >
                    <option value="ALL">Tất cả tài khoản</option>
                    {(accountStatuses.length ? accountStatuses : Object.keys(ACCOUNT)).map((code) => (
                        <option key={code} value={code}>
                            {ACCOUNT[code]?.[0] || code}
                        </option>
                    ))}
                </select>
                <button
                    disabled={loading}
                    onClick={() => fetchTechnicians(currentPage)}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                    <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Làm mới
                </button>
            </div>
            <p className="mt-2 text-xs text-slate-400">Tìm kiếm, lọc và thống kê trên trang hiện tại.</p>
        </div>
    );
}
