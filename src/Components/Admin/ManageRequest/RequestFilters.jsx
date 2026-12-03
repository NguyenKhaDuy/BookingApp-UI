import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
export default function RequestFilters({ search, setSearch, statusFilter, setStatusFilter }) {
    return (
        <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-lg border bg-white px-3 py-2 shadow-sm">
                <Search className="mr-2 w-4 text-gray-500" />
                <input
                    placeholder="Tìm tên khách/mã..."
                    className="w-52 text-sm outline-none"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="flex items-center rounded-lg border bg-white px-3 py-2 shadow-sm">
                <SlidersHorizontal className="mr-2 w-4 text-gray-500" />
                <select
                    className="bg-transparent text-sm outline-none"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="">Tất cả</option>
                    <option value="PENDING">PENDING</option>
                    <option value="ACCEPTED">ACCEPTED</option>
                    <option value="DONE">DONE</option>
                    <option value="CANCEL">CANCEL</option>
                    <option value="CLOSED">CLOSED</option>
                </select>
            </div>
        </div>
    );
}
