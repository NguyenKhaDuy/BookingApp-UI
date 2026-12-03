import React from 'react';
export default function NotificationTypeBadge({ t }) {
    if (!t) {
        return <span className="rounded bg-gray-200 px-2 py-0.5 text-xs text-gray-600">UNDEFINED</span>;
    }

    const typeStr = typeof t === 'object' ? t.type : t;

    return (
        <span
            className={`rounded px-2 py-0.5 text-xs ${
                typeStr === 'INFO'
                    ? 'bg-blue-100 text-blue-700'
                    : typeStr === 'WARNING'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
            } `}
        >
            {typeStr}
        </span>
    );
}
