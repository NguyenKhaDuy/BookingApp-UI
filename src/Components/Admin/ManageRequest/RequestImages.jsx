import React from 'react';
import Label from './Label.jsx';
export default function RequestImages({ detail, setPreview }) {
    return (
        <div>
            <Label>Hình ảnh</Label>
            {detail.image_request?.length > 0 ? (
                <div className="mt-2 grid grid-cols-3 gap-3">
                    {detail.image_request.map((img, idx) => (
                        <img
                            key={idx}
                            src={`data:image/jpeg;base64,${img}`}
                            onClick={() => setPreview(`data:image/jpeg;base64,${img}`)}
                            className="h-24 w-full cursor-pointer rounded-md border object-cover transition hover:opacity-80"
                        />
                    ))}
                </div>
            ) : (
                <p className="mt-1 italic text-gray-500">Không có hình</p>
            )}
        </div>
    );
}
