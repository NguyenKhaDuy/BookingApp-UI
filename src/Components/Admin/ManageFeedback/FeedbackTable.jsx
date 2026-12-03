import React from 'react';
import FeedbackRow from './FeedbackRow';
export default function FeedbackTable({ requests, openDetail }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow">
            <table className="w-full min-w-[850px] text-sm">
                <thead className="border-b bg-gray-50 text-xs uppercase text-gray-600">
                    <tr>
                        <th className="px-3 py-3 text-left">Mã feedback</th>
                        <th className="px-3 py-3 text-left">Mã yêu cầu</th>
                        <th className="px-3 py-3 text-left">Khách hàng</th>
                        <th className="px-3 py-3 text-left">Kỹ thuật</th>
                        <th className="px-3 py-3 text-left">Trạng thái</th>
                        <th className="px-3 py-3 text-left">Nhân viên xử lý</th>
                        <th className="px-3 py-3 text-center">Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.length > 0 ? (
                        requests.map((r) => <FeedbackRow key={r.id_feedback} r={r} openDetail={openDetail} />)
                    ) : (
                        <tr>
                            <td colSpan={7} className="py-4 text-center text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
