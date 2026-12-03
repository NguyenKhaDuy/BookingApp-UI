import React from 'react';
import { BadgeInfo } from 'lucide-react';
export default function FeedbackHeader() {
    return (
        <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
            <BadgeInfo className="h-6 w-6 text-orange-600" /> Quản lý Feedback
        </h2>
    );
}
