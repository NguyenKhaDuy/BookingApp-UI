import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export default function PaymentMethodPagination({ page, totalPages, loadData }) {
    return (
        <div className="flex items-center justify-center gap-2 bg-white p-4">
            <button
                disabled={page === 0}
                onClick={() => loadData(page - 1)}
                className="rounded-lg border p-2 disabled:opacity-40"
            >
                <ChevronLeft className="h-4 w-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
                <button
                    key={i}
                    onClick={() => loadData(i)}
                    className={`rounded-lg border px-3 py-1 text-sm ${
                        i === page ? 'border-orange-600 bg-orange-600 text-white' : ''
                    }`}
                >
                    {i + 1}
                </button>
            ))}

            <button
                disabled={page >= totalPages - 1}
                onClick={() => loadData(page + 1)}
                className="rounded-lg border p-2 disabled:opacity-40"
            >
                <ChevronRight className="h-4 w-4" />
            </button>
        </div>
    );
}
