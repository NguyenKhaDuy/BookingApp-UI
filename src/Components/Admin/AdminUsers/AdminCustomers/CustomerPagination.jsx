import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CustomerPagination({ filtered, totalPages, currentPage, loading, setCurrentPage }) {
    const pages = [...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages])]
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);
    const pageButton =
        'rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-600 hover:bg-orange-50 disabled:opacity-40';
    return (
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
    );
}
