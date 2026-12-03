import React from 'react';
import { hasReply } from './feedbackUtils';
export default function FeedbackStatusBadge({ item }) {
    return (
        <span
            className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${hasReply(item) ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}
        >
            {hasReply(item) ? 'Đã phản hồi' : 'Chưa phản hồi'}
        </span>
    );
}
