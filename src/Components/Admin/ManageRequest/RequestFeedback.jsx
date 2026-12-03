import React from 'react';
import Label from './Label.jsx';
export default function RequestFeedback({ detail }) {
    return (
        <div>
            <Label>Feedback từ khách hàng</Label>
            <div className="mt-2 space-y-2">
                {detail.feedback.map((f) => (
                    <div key={f.id_feedback} className="rounded-md border border-gray-200 bg-white p-3 shadow-sm">
                        <p className="font-medium text-gray-800">{f.name_customer}</p>
                        <p className="mt-1 text-sm text-gray-600">{f.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
