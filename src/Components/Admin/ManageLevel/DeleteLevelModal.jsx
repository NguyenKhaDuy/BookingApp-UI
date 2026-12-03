import React from 'react';
export default function DeleteLevelModal({ confirmDeleteId, setConfirmDeleteId, handleDelete }) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black bg-opacity-40">
            <div className="w-80 select-none rounded-lg bg-white p-6 text-center shadow-lg">
                <h3 className="mb-3 text-lg font-semibold">Xác nhận xoá</h3>
                <p className="mb-6 text-gray-600">Bạn có chắc muốn xoá mục này?</p>

                <div className="flex justify-center gap-3">
                    <button
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-md border px-4 py-2 transition hover:bg-gray-100"
                    >
                        Hủy
                    </button>

                    <button
                        onClick={() => handleDelete(confirmDeleteId)}
                        className="rounded-md bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
                    >
                        Xoá
                    </button>
                </div>
            </div>
        </div>
    );
}
