import React from 'react';
import { X } from 'lucide-react';

export default function NotificationDetailModal({ detail, setDetail }) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-5 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Chi tiết thông báo</h3>
                    <button aria-label="Đóng" onClick={() => setDetail(null)}>
                        <X size={20} />
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                        ['ID thông báo', detail.id_notify],
                        ['Tiêu đề', detail.title],
                        ['ID người nhận', detail.id_user_notify],
                        ['Loại thông báo', detail.type],
                        ['ID loại', detail.id_type],
                        ['Tên nhân viên', detail.staffName],
                        ['ID nhân viên', detail.idStaff],
                        ['Thời gian gửi', detail.dateTime],
                        ['Ngày tạo', detail.created_at],
                        ['Cập nhật gần nhất', detail.updated_at],
                    ].map(([label, value]) => (
                        <div key={label} className="min-w-0 rounded-lg bg-gray-50 p-3">
                            <p className="text-xs text-gray-500">{label}</p>
                            <p className="break-all font-medium">{value || 'Chưa có thông tin'}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-4 rounded-lg border p-3">
                    <h4 className="mb-2 font-semibold">Nội dung thông báo</h4>
                    <p className="whitespace-pre-wrap break-words">{detail.message || 'Chưa có nội dung'}</p>
                </div>
            </div>
        </div>
    );
}
