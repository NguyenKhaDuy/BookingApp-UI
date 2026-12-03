import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function LocationPagination({ page, totalPage, loadData }) {
    return (
        <div className="mt-4 flex select-none items-center justify-center gap-2">
            <button
                disabled={page <= 1}
                onClick={() => loadData(page - 1)}
                className="rounded-lg border p-2 hover:bg-orange-50 disabled:opacity-40"
            >
                <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPage }).map((_, idx) => (
                <button
                    key={idx}
                    onClick={() => loadData(idx + 1)}
                    className={`rounded-lg border px-3 py-1 text-sm ${
                        idx + 1 === page ? 'border-orange-500 bg-orange-500 text-white' : 'hover:bg-orange-50'
                    }`}
                >
                    {idx + 1}
                </button>
            ))}
            <button
                disabled={page >= totalPage}
                onClick={() => loadData(page + 1)}
                className="rounded-lg border p-2 hover:bg-orange-50 disabled:opacity-40"
            >
                <ChevronRight className="h-4 w-4" />
            </button>
        </div>
    );
}
