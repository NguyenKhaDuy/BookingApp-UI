import React from 'react';
import { X } from 'lucide-react';
export default function RequestDetailHeader({ detail, setOpen }) {
    return (
        <div className="flex items-center justify-between border-b bg-gray-50/80 px-6 py-4">
            <div>
                <h3 className="text-lg font-semibold uppercase tracking-wide text-gray-800">Chi tiết yêu cầu</h3>
                <p className="mt-0.5 text-xs text-gray-500">
                    Mã yêu cầu: <span className="font-medium text-gray-700">{detail.id_request}</span>
                </p>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-2 transition hover:bg-gray-200">
                <X size={18} />
            </button>
        </div>
    );
}
