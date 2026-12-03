import React from 'react';
import Label from './Label.jsx';
export default function RequestDescription({ detail }) {
    return (
        <div>
            <Label>Mô tả</Label>
            <div className="mt-1 rounded-lg border border-gray-200 bg-gray-50 p-3 leading-relaxed text-gray-800">
                {detail.description}
            </div>
        </div>
    );
}
