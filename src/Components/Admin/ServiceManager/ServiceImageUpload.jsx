import React from 'react';

export default function ServiceImageUpload({ preview, handleSelectImage }) {
    return (
        <div className="mt-4">
            {preview && <img src={preview} alt="" className="mb-3 h-28 w-28 rounded-lg border object-cover" />}

            <input type="file" accept="image/*" onChange={handleSelectImage} />
        </div>
    );
}
