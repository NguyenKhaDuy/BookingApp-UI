import React from 'react';
import { Search } from 'lucide-react';
import { input, statuses } from './promotionUtils';

export default function PromotionToolbar({ filtered, search, setSearch, filter, setFilter, options }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
            <div>
                <h2 className="font-semibold text-slate-900">Danh sách khuyến mãi</h2>
                <p className="mt-1 text-xs text-slate-500">{filtered.length} chương trình trên trang hiện tại</p>
            </div>
            <div className="flex min-w-0 flex-wrap gap-2">
                <div className="relative min-w-0 flex-1">
                    <Search size={16} className="absolute left-3 top-3 text-slate-400" />
                    <input
                        className={`${input} pl-9`}
                        placeholder="Tìm khuyến mãi..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <select
                    className={`${input} w-auto max-w-full`}
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="ALL">Tất cả trạng thái</option>
                    {options.map((s) => (
                        <option key={s} value={s}>
                            {statuses[s] || s}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
