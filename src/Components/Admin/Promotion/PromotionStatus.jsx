import React from 'react';
import { statuses, statusColors } from './promotionUtils';

export default function PromotionStatus({ value }) {
    return (
        <span
            className={`inline-block break-words rounded-md px-2 py-1 text-xs ${statusColors[value] || 'bg-gray-100 text-gray-600'}`}
        >
            {statuses[value] || value || '—'}
        </span>
    );
}
