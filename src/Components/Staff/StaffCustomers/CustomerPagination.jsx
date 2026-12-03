import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function CustomerPagination({
    filtered,
    totalPages,
    currentPage,
    loading,
    setCurrentPage,
    pages,
    pageButton,
}) {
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
