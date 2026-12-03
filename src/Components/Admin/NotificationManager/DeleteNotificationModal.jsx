import React from 'react';

export default function DeleteNotificationModal({ cancelDelete, confirmDelete, loadingDelete }) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40">
            <div className="w-[380px] space-y-4 rounded-xl bg-white p-6 text-center shadow-xl">
                <h3 className="text-lg font-semibold text-gray-800">Xoá thông báo?</h3>
                <p className="text-sm text-gray-600">Hành động này không thể hoàn tác. Bạn chắc chắn muốn xoá?</p>

                <div className="flex justify-center gap-3 pt-2">
                    <button
                        onClick={cancelDelete}
                        className="rounded-lg border px-4 py-2 hover:bg-gray-100"
                        disabled={loadingDelete}
                    >
                        Huỷ
                    </button>
                    <button
                        onClick={confirmDelete}
                        className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-40"
                        disabled={loadingDelete}
                    >
                        {loadingDelete ? 'Đang xoá...' : 'Xoá'}
                    </button>
                </div>
            </div>
        </div>
    );
}
