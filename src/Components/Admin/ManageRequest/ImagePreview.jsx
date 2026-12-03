import React from 'react';

export default function ImagePreview({ preview, setPreview }) {
    return (
        <div
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70"
        >
            <img src={preview} className="max-h-[90vh] max-w-[90vw] rounded-lg" />
        </div>
    );
}
