import React from 'react';
const badge = (st) =>
    ({
        PENDING: 'bg-yellow-500',
        RECEIVED: 'bg-blue-500',
        COMPLETED: 'bg-green-600',
        INCOMPLETE: 'bg-orange-500',
        RECEIVING: 'bg-purple-600',
        CANCEL: 'bg-red-500',
        CLOSED: 'bg-gray-500',
    })[st] || 'bg-gray-400';
export default function RequestStatusBadge({ status }) {
    return <span className={`${badge(status)} rounded-full px-2 py-1 text-xs text-white`}>{status}</span>;
}
