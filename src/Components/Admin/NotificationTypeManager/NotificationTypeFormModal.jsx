import React from 'react';
import { X } from 'lucide-react';
export default function NotificationTypeFormModal({ editing, form, setForm, setModalOpen, handleSave }) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40">
            <div className="relative w-[400px] space-y-4 rounded-xl bg-white p-6 shadow-xl">
                <button
                    onClick={() => setModalOpen(false)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
                >
                    <X size={20} />
                </button>

                <h3 className="text-lg font-semibold">{editing ? 'Chỉnh sửa loại' : 'Thêm loại thông báo'}</h3>

                <div className="space-y-3">
                    <input
                        className="w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                        placeholder="Loại (ví dụ: WARNING, INFO...)"
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                    />

                    <textarea
                        className="h-24 w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                        placeholder="Mô tả..."
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                    ></textarea>
                </div>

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
