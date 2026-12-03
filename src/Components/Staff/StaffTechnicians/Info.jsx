import React from 'react';
import { display } from './technicianUtils';
export default function Info({ label, value }) {
    return (
        <div className="min-w-0 rounded-lg bg-gray-50 p-3">
            <div className="mb-1 text-xs text-gray-500">{label}</div>
            <div className="break-words font-medium text-gray-800">{display(value)}</div>
        </div>
    );
}
