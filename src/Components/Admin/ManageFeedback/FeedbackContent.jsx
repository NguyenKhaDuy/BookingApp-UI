import React from 'react';
import { formatDate } from './feedbackUtils';
export default function FeedbackContent({ selected }) {
    return (
        <div>
            <h4 className="mb-2 text-sm font-semibold">Feedback của khách</h4>
            {selected.content ? (
                <div className="rounded-xl border bg-white p-3 shadow-sm">
                    <div className="text-sm leading-relaxed">{selected.content}</div>
                    <div className="mt-2 text-[11px] text-gray-500">{formatDate(selected.created_at)}</div>
                </div>
            ) : (
                <div className="text-sm italic text-gray-500">Chưa có feedback</div>
            )}
        </div>
    );
}
