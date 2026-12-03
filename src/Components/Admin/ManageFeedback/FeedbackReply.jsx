import React from 'react';
import { Send } from 'lucide-react';
import { hasReply } from './feedbackUtils';
export default function FeedbackReply({ selected, reply, setReply, sending, handleReply }) {
    return (
        <>
            {hasReply(selected) ? (
                <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <h4 className="text-sm font-semibold text-emerald-700">Đã phản hồi</h4>
                    <p className="text-sm text-gray-700">
                        <b>Nhân viên phản hồi:</b> {selected.fullNameStaff || 'Chưa có tên nhân viên'}
                    </p>
                    <p className="break-all text-xs text-gray-500">Mã nhân viên: {selected.idStaff}</p>
                    <p className="text-xs text-emerald-700">Không thể gửi thêm phản hồi.</p>
                </div>
            ) : (
                <div className="space-y-2">
                    <textarea
                        rows={3}
                        value={reply}
                        disabled={sending}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder="Nhập phản hồi..."
                        className="w-full rounded-xl border border-gray-300 bg-white p-4 text-sm outline-orange-500 transition focus:border-orange-500 focus:ring-1 focus:ring-orange-400"
                    />
                    <button
                        onClick={handleReply}
                        disabled={sending || !reply.trim()}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 p-2.5 font-medium text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Send className="h-4 w-4" />
                        {sending ? 'Đang gửi...' : 'Gửi phản hồi'}
                    </button>
                </div>
            )}
        </>
    );
}
