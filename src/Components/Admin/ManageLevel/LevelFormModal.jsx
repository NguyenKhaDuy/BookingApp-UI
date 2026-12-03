import React from 'react';
export default function LevelFormModal({ isEdit, formData, setFormData, setModalOpen, handleSave }) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40">
            <div className="w-[420px] space-y-4 rounded-lg bg-white p-5 shadow-xl">
                <h2 className="text-lg font-semibold">{isEdit ? 'Chỉnh sửa Level' : 'Thêm Level'}</h2>

                <div className="space-y-1">
                    <label className="text-sm">Level</label>
                    <input
                        className="w-full rounded-xl border border-gray-300 p-4 px-3 py-2 outline-orange-500"
                        value={formData.level}
                        onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-sm">Mô tả</label>
                    <textarea
                        className="w-full rounded-xl border border-gray-300 p-4 px-3 py-2 outline-orange-500"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    ></textarea>
                </div>

                <div className="flex justify-end gap-2">
                    <button onClick={() => setModalOpen(false)} className="rounded-lg border px-4 py-2">
                        Hủy
                    </button>
                    <button onClick={handleSave} className="rounded-lg bg-orange-600 px-4 py-2 text-white">
                        Lưu
                    </button>
                </div>
            </div>
        </div>
    );
}
