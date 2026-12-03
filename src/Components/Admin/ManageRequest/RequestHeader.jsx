import React from 'react';
import { FileWarning } from 'lucide-react';
export default function RequestHeader() {
    return (
        <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
            <FileWarning className="h-6 w-6 text-orange-600" />
            Quản lý yêu cầu
        </h2>
    );
}
