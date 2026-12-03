import React from 'react';

export default function DeleteOtpModal({ selectedIds, setConfirmDelete, confirmDeleteAction, loading, canDelete }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-[350px] space-y-5 rounded-2xl bg-white p-6 shadow-xl">
                <p className="text-center text-lg font-semibold">Xác nhận xóa</p>
                <p className="text-center text-sm text-gray-500">Xóa {selectedIds.length} OTP?</p>

                <div className="flex justify-end gap-3">
                    <button
                        disabled={loading}
                        onClick={() => setConfirmDelete(false)}
                        className="rounded-lg border px-4 py-2"
                    >
                        Hủy
                    </button>
                    <button
                        disabled={loading || !canDelete}
                        onClick={confirmDeleteAction}
                        className="rounded-lg bg-red-600 px-4 py-2 text-white"
                    >
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
