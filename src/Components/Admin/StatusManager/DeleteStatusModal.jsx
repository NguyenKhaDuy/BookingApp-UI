import React from 'react';

export default function DeleteStatusModal({ setConfirmOpen, deleteStatus }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-[360px] rounded-xl bg-white p-5 shadow">
                <h3 className="text-lg font-semibold">Xác nhận xóa</h3>
                <p className="my-3 text-gray-600">Bạn có chắc muốn xóa trạng thái này?</p>

                <div className="flex justify-end gap-2">
                    <button onClick={() => setConfirmOpen(false)} className="rounded-lg border px-4 py-2">
                        Hủy
                    </button>
                    <button onClick={deleteStatus} className="rounded-lg bg-red-600 px-4 py-2 text-white">
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
