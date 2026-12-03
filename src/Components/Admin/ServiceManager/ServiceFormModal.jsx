import React from 'react';
import ServiceImageUpload from './ServiceImageUpload';
export default function ServiceFormModal({
    editData,
    serviceName,
    setServiceName,
    preview,
    handleSelectImage,
    setModalOpen,
    saveModal,
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="animate-scaleIn w-[400px] rounded-xl bg-white p-5 shadow">
                <h3 className="mb-3 text-lg font-semibold">{editData ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}</h3>

                <input
                    className="w-full rounded-lg border border-gray-300 p-3 outline-orange-500"
                    placeholder="Tên dịch vụ"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                />

                <ServiceImageUpload {...{ preview, handleSelectImage }} />

                <div className="mt-4 flex justify-end gap-2">
                    <button onClick={() => setModalOpen(false)} className="rounded-lg border px-4 py-2">
                        Hủy
                    </button>
                    <button onClick={saveModal} className="rounded-lg bg-orange-600 px-4 py-2 text-white">
                        Lưu
                    </button>
                </div>
            </div>
        </div>
    );
}
