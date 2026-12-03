import React from 'react';

export default function RoleFormModal({ editData, roleName, setRoleName, setModalOpen, saveModal }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="animate-scaleIn w-[400px] rounded-xl bg-white p-5 shadow">
                <h3 className="mb-3 text-lg font-semibold">{editData ? 'Sửa Role' : 'Thêm Role'}</h3>

                <div className="flex flex-col gap-3">
                    <input
                        className="rounded-xl border border-gray-300 p-4 outline-orange-500"
                        placeholder="Tên Role (VD: ADMIN, USER...)"
                        value={roleName}
                        onChange={(e) => setRoleName(e.target.value)}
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
