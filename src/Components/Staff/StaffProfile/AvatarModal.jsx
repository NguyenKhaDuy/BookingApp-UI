import React from 'react';
import { X, Loader2 } from 'lucide-react';
import avatarDefault from '../../../assets/default-avatar.jpg';
export default function AvatarModal({ avatarFile, uploading, setAvatarFile, preview, upload }) {
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Đổi ảnh đại diện"
            className="fixed inset-0 z-[9999] !m-0 flex items-center justify-center bg-slate-900/50 p-4"
        >
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">Đổi ảnh đại diện</h2>
                    <button disabled={uploading} onClick={() => setAvatarFile(null)} title="Đóng">
                        <X size={22} />
                    </button>
                </div>
                <img
                    src={preview || avatarDefault}
                    alt="Xem trước ảnh"
                    className="mx-auto my-6 h-36 w-36 rounded-full object-cover ring-4 ring-orange-100"
                />
                <p className="break-all text-center text-sm text-slate-500">{avatarFile.name}</p>
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        disabled={uploading}
                        onClick={() => setAvatarFile(null)}
                        className="rounded-xl border px-4 py-2.5 text-sm"
                    >
                        Hủy
                    </button>
                    <button
                        disabled={uploading}
                        onClick={upload}
                        className="flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        {uploading && <Loader2 size={16} className="animate-spin" />} Lưu ảnh
                    </button>
                </div>
            </div>
        </div>
    );
}
