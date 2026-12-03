import React from 'react';
import { ListChecks, Plus } from 'lucide-react';

export default function StatusHeader({ openAdd }) {
    return (
        <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
                <ListChecks className="h-6 w-6 text-orange-600" />
                Quản lý Trạng thái
            </h2>

            <button
                onClick={openAdd}
                className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
            >
                <Plus className="h-4 w-4" /> Thêm mới
            </button>
        </div>
    );
}
