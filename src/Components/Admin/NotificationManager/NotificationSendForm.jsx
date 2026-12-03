import React from 'react';
import { Send } from 'lucide-react';

export default function NotificationSendForm({ form, setForm, sendNotification }) {
    return (
        <div className="space-y-4 rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="text-lg font-medium">
                Gửi thông báo {form.title && <span className="text-orange-600">(đang chọn)</span>}
            </h3>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                <input
                    className="col-span-1 rounded-xl border border-gray-300 p-4 outline-orange-500"
                    placeholder="Tiêu đề"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                />

                <input
                    className="col-span-1 rounded-xl border border-gray-300 p-4 outline-orange-500"
                    placeholder="Nội dung"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                />

                <select
                    className="col-span-1 rounded-xl border border-gray-300 p-4 outline-orange-500"
                    value={form.sendTo}
                    onChange={(e) => setForm({ ...form, sendTo: e.target.value })}
                >
                    <option value="ALL">Toàn bộ người dùng</option>
                    <option value="USER">Người dùng cụ thể</option>
                </select>

                <button
                    onClick={sendNotification}
                    className="col-span-1 flex items-center justify-center gap-1 rounded-lg bg-orange-600 px-3 py-2 text-white hover:bg-orange-700"
                >
                    <Send size={18} /> Gửi thông báo
                </button>
            </div>

            {form.sendTo === 'USER' && (
                <input
                    className="w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                    placeholder="Nhập ID hoặc Email người nhận"
                    value={form.userId}
                    onChange={(e) => setForm({ ...form, userId: e.target.value })}
                />
            )}
        </div>
    );
}
