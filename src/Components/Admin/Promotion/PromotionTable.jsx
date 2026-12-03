import React from 'react';
import { Loader2, AlertCircle, Inbox } from 'lucide-react';
import { button } from './promotionUtils';
import EmptyState from './EmptyState';
import PromotionRow from './PromotionRow';

export default function PromotionTable({ loading, error, filtered, refresh, setSearch, setFilter, open }) {
    return (
        <>
            {loading ? (
                <EmptyState icon={Loader2} spin text="Đang tải khuyến mãi..." />
            ) : error ? (
                <EmptyState icon={AlertCircle} text={error}>
                    <button className={button} onClick={() => refresh((n) => n + 1)}>
                        Thử lại
                    </button>
                </EmptyState>
            ) : !filtered.length ? (
                <EmptyState icon={Inbox} text="Không có khuyến mãi phù hợp.">
                    <button
                        className={button}
                        onClick={() => {
                            setSearch('');
                            setFilter('ALL');
                        }}
                    >
                        Xóa bộ lọc
                    </button>
                </EmptyState>
            ) : (
                <div className="min-w-0 overflow-x-auto">
                    <table className="w-full min-w-[650px] table-fixed text-left text-sm">
                        <thead className="bg-slate-50 text-xs font-medium text-slate-500">
                            <tr>
                                <th className="w-[29%] px-3 py-3 font-medium">Khuyến mãi</th>
                                <th className="w-[22%] px-3 py-3 font-medium">Ưu đãi</th>
                                <th className="w-[19%] px-3 py-3 font-medium">Thời gian</th>
                                <th className="w-[15%] px-3 py-3 font-medium">Trạng thái</th>
                                <th className="w-[15%] px-2 py-3 text-center font-medium">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filtered.map((p) => (
                                <PromotionRow key={p.idPromotion} item={p} onAction={open} />
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
}
