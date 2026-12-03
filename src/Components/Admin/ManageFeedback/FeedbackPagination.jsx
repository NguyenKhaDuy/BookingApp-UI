import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function FeedbackPagination({ page, setPage, totalPages }) {
    return (
        <div className="mt-3 flex justify-center gap-2">
            <button
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                className="rounded border p-2 disabled:opacity-40"
            >
                <ChevronLeft className="h-4 w-4" />
            </button>

            {[...Array(totalPages)].map((_, i) => (
                <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`rounded border px-3 py-1 ${i === page ? 'bg-orange-500 text-white' : ''}`}
                >
                    {i + 1}
                </button>
            ))}

            <button
                disabled={page === totalPages - 1}
                onClick={() => setPage(page + 1)}
                className="rounded border p-2 disabled:opacity-40"
            >
                <ChevronRight className="h-4 w-4" />
            </button>
        </div>
    );
}
