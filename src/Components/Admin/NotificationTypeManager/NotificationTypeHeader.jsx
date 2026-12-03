import React from 'react';
import { Bell, Plus } from 'lucide-react';
export default function NotificationTypeHeader({ openAdd }) {
    return (
        <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
                <Bell className="h-6 w-6 text-orange-600" />
                Quản lý loại thông báo
            </h2>

            <button
                onClick={openAdd}
                className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm text-white shadow transition-all hover:bg-orange-600"
            >
                <Plus className="h-4 w-4" /> Thêm loại thông báo
            </button>
        </div>
    );
}
