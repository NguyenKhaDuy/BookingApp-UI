import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { button } from './promotionUtils';

export default function PromotionPagination({ filtered, loading, current, total, setPage }) {
    return (
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 p-3 text-xs text-slate-500">
            <span>Hiển thị {filtered.length} chương trình</span>
            <div className="flex items-center gap-2">
                <button
                    aria-label="Trang trước"
                    className={button}
                    disabled={loading || current <= 1}
                    onClick={() => setPage(current - 1)}
                >
                    <ChevronLeft size={15} />
                </button>
                <span className="rounded-lg bg-slate-100 px-3 py-2 font-medium text-slate-700">
                    {total ? current : 0} / {total}
                </span>
                <button
                    aria-label="Trang sau"
                    className={button}
                    disabled={loading || current >= total}
                    onClick={() => setPage(current + 1)}
                >
                    <ChevronRight size={15} />
                </button>
            </div>
        </footer>
    );
}
