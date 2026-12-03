import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function RequestPagination({ page, setPage, totalPages }) {
    return (
        <div className="mt-5 flex items-center justify-center gap-2">
            <button
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                className="rounded border p-2 disabled:opacity-40"
            >
                <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
                <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`rounded border px-3 py-1 text-sm ${i === page ? 'bg-orange-500 text-white' : ''}`}
                >
                    {i + 1}
                </button>
            ))}

            <button
                disabled={page >= totalPages - 1}
                onClick={() => setPage(page + 1)}
                className="rounded border p-2 disabled:opacity-40"
            >
                <ChevronRight size={16} />
            </button>
        </div>
    );
}
