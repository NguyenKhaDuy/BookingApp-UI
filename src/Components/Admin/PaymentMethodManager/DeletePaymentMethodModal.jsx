import React from 'react';

export default function DeletePaymentMethodModal({ setConfirmOpen, deletePayment }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="animate-scaleIn w-[380px] rounded-2xl bg-white p-6 shadow-xl">
                <h3 className="text-xl font-semibold text-gray-800">Xác nhận xóa</h3>
                <p className="mt-2 leading-relaxed text-gray-600">
                    Bạn có chắc chắn muốn xóa phương thức thanh toán này không?
                    <br />
                    Hành động này <span className="font-semibold">không thể hoàn tác</span>.
                </p>

                <div className="mt-5 flex justify-end gap-2">
                    <button
                        onClick={() => setConfirmOpen(false)}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100"
                    >
                        Hủy
                    </button>

                    <button
                        onClick={deletePayment}
                        className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
                    >
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
