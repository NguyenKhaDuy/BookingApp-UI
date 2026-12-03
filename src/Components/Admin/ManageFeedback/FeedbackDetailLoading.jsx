import React from 'react';

export default function FeedbackDetailLoading() {
    return (
        <div className="space-y-4">
            <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-gray-200" />
            <div className="h-3 w-1/3 animate-pulse rounded bg-gray-200" />
            <div className="mt-3 h-24 animate-pulse rounded bg-gray-200" />
        </div>
    );
}
