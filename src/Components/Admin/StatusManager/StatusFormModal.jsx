import React from 'react';

export default function StatusFormModal({
    editData,
    nameStatus,
    setNameStatus,
    description,
    setDescription,
    setModalOpen,
    saveModal,
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-[450px] rounded-xl bg-white p-5 shadow">
                <h3 className="mb-3 text-lg font-semibold">{editData ? 'Sửa Trạng thái' : 'Thêm Trạng thái'}</h3>

                <div className="flex flex-col gap-3">
                    <input
                        className="rounded border p-3 outline-orange-500"
                        placeholder="Tên trạng thái"
                        value={nameStatus}
                        onChange={(e) => setNameStatus(e.target.value)}
                    />

                    <textarea
                        rows={3}
                        className="rounded border p-3 outline-orange-500"
                        placeholder="Mô tả"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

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
