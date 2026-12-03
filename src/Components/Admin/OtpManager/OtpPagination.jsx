import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function OtpPagination({ page, setPage, totalPages }) {
    return (
        <div className="flex items-center justify-center gap-2 bg-white p-3">
            <button
                disabled={page === 0}
                onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                className="rounded-lg border p-2"
            >
                <ChevronLeft className="h-4 w-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
                <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`rounded-lg border px-3 py-1 text-sm ${
                        i === page ? 'border-orange-600 bg-orange-600 text-white' : 'hover:bg-orange-50'
                    }`}
                >
                    {i + 1}
                </button>
            ))}

            <button
                disabled={totalPages === 0 || page >= totalPages - 1}
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages - 1))}
                className="rounded-lg border p-2"
            >
                <ChevronRight className="h-4 w-4" />
            </button>
        </div>
    );
}
