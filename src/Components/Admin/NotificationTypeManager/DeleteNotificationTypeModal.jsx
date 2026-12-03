import React from 'react';

export default function DeleteNotificationTypeModal({ setConfirmDelete, confirmDeleteAction }) {
    return (
        <div className="animate-fadeIn fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40">
            <div className="w-[350px] space-y-5 rounded-2xl bg-white p-6 shadow-xl">
                <div className="space-y-2 text-center">
                    <p className="text-lg font-semibold text-gray-800">Xác nhận xóa</p>
                    <p className="text-sm text-gray-500">
                        Bạn có chắc muốn xóa loại thông báo này?
                        <br />
                        Hành động này không thể hoàn tác.
                    </p>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        onClick={() => setConfirmDelete({ open: false, id: null })}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100"
                    >
                        Hủy
                    </button>

                    <button
                        onClick={confirmDeleteAction}
                        className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
                    >
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
