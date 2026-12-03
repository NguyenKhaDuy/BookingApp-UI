import React from 'react';
import { X } from 'lucide-react';

export default function NotificationDetailModal({ detail, setDetail }) {
    return (
        <div
            className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40 p-3"
            onClick={() => setDetail(null)}
        >
            <div
                role="dialog"
                aria-modal="true"
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between border-b pb-3">
                    <h3 className="text-lg font-bold">Chi tiết thông báo</h3>
                    <button aria-label="Đóng" onClick={() => setDetail(null)}>
                        <X size={22} />
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                        ['ID thông báo', detail.id_notify],
                        ['ID người nhận', detail.id_user_notify],
                        ['Tiêu đề', detail.title],
                        ['Loại thông báo', typeof detail.type === 'object' ? detail.type?.type : detail.type],
                        ['ID loại', detail.id_type],
                        ['Tên nhân viên', detail.staffName],
                        ['ID nhân viên', detail.idStaff],
                        ['Thời gian gửi', detail.dateTime],
                        ['Ngày tạo', detail.created_at],
                        ['Cập nhật gần nhất', detail.updated_at],
                    ].map(([label, value]) => (
                        <div key={label} className="min-w-0 rounded-lg bg-gray-50 p-3">
                            <p className="text-xs text-gray-500">{label}</p>
                            <p className="mt-1 break-all text-sm font-medium">{value ?? 'Chưa có thông tin'}</p>
                        </div>
                    ))}
                    <div className="min-w-0 rounded-lg bg-orange-50 p-3 sm:col-span-2">
                        <p className="text-xs text-orange-700">Nội dung thông báo</p>
                        <p className="mt-1 whitespace-pre-wrap break-words text-sm">
                            {detail.message || 'Chưa có nội dung'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
