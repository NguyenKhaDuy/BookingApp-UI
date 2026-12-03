import React from 'react';

export default function DeleteServiceModal({ setConfirmOpen, deleteService }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="animate-scaleIn w-[350px] rounded-xl bg-white p-6 shadow-xl">
                <h3 className="text-xl font-semibold text-gray-800">Xác nhận xóa</h3>
                <p className="mt-2 text-gray-600">
                    Bạn có chắc chắn muốn xóa dịch vụ này không?
                    <br />
                    Hành động này <b>không thể hoàn tác</b>.
                </p>

                <div className="mt-5 flex justify-end gap-2">
                    <button onClick={() => setConfirmOpen(false)} className="rounded-lg border px-4 py-2 text-gray-700">
                        Hủy
                    </button>
                    <button onClick={deleteService} className="rounded-lg bg-red-600 px-4 py-2 text-white">
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
