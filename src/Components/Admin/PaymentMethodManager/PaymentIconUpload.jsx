import React from 'react';

export default function PaymentIconUpload({ preview, handleFileChange }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium">Icon</label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {preview && <img src={preview} className="mt-2 h-16 w-16 rounded border object-cover" />}
        </div>
    );
}
