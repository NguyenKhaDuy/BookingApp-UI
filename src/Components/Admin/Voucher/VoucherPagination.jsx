import React from "react";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { btn } from './voucherUtils';
export default function VoucherPagination({ filtered, loading, page, pages, setPage }) {
 return (
<footer className="flex items-center justify-between border-t border-slate-100 p-4 text-sm text-slate-500">
    <span>Hiển thị {filtered.length} voucher</span>
    <div className="flex items-center gap-2">
        <button
            className={btn}
            disabled={loading || page <= 1}
            onClick={() => setPage((p) => p - 1)}
            aria-label="Trang trước"
        >
            <ChevronLeft size={16} />
        </button>
        <span>
            {pages ? page : 0} / {pages}
        </span>
        <button
            className={btn}
            disabled={loading || page >= pages}
            onClick={() => setPage((p) => p + 1)}
            aria-label="Trang sau"
        >
            <ChevronRight size={16} />
        </button>
    </div>
</footer>
 );
}
