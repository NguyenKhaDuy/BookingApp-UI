import React from 'react';
import { X } from 'lucide-react';

export default function NotificationFormModal({ editing, form, setForm, types, handleSave, setModalOpen }) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40">
            <div className="relative max-h-[90vh] w-[460px] space-y-4 overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
                <button
                    onClick={() => setModalOpen(false)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
                >
                    <X size={20} />
                </button>

                <h3 className="text-lg font-semibold">{editing ? 'Chỉnh sửa thông báo' : 'Thêm thông báo'}</h3>

                <input
                    className="w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                    placeholder="Tiêu đề"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                />

                <textarea
                    className="h-24 w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                    placeholder="Nội dung..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                ></textarea>

                <select
                    className="w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                    value={form.id_type}
                    onChange={(e) => setForm({ ...form, id_type: e.target.value })}
                >
                    <option value="">-- Chọn loại thông báo --</option>
                    {types.map((t) => (
                        <option key={t.id} value={t.id}>
                            {t.type} - {t.description}
                        </option>
                    ))}
                </select>

                <button
                    onClick={handleSave}
                    className="w-full rounded-lg bg-orange-600 py-2 text-white hover:bg-orange-700"
                >
                    {editing ? 'Lưu thay đổi' : 'Thêm mới'}
                </button>
            </div>
        </div>
    );
}
