import React from 'react';

export default function DeleteLocationModal({ setConfirmOpen, confirmDelete }) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-[400px] rounded-xl bg-white p-6 shadow-xl">
                <h3 className="mb-2 text-lg font-semibold text-gray-800">Xác nhận xóa</h3>
                <p className="mb-5 text-gray-600">
                    Bạn có chắc chắn muốn xóa vị trí này? Dữ liệu sẽ không thể phục hồi!
                </p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={() => setConfirmOpen(false)}
                        className="rounded-lg border px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                        Hủy
                    </button>

                    <button
                        onClick={confirmDelete}
                        className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                    >
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
