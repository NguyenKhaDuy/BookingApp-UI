import React from 'react';
import { Eye } from 'lucide-react';
import { hasReply } from './feedbackUtils';
import FeedbackStatusBadge from './FeedbackStatusBadge';
export default function FeedbackRow({ r, openDetail }) {
    return (
        <tr key={r.id_feedback} className="border-b hover:bg-gray-50">
            <td className="max-w-[180px] break-all px-3 py-3">{r.id_feedback}</td>
            <td className="max-w-[180px] break-all px-3 py-3">{r.id_request}</td>
            <td className="px-3 py-3 font-medium">{r.name_customer}</td>
            <td className="px-3 py-3">{r.name_techinician || '—'}</td>
            <td className="px-3 py-3">
                <FeedbackStatusBadge item={r} />
            </td>
            <td className="px-3 py-3">{hasReply(r) ? r.fullNameStaff || 'Chưa có tên nhân viên' : '—'}</td>
            <td className="px-3 py-3 text-center">
                <button
                    onClick={() => openDetail(r.id_feedback)}
                    className="rounded-lg bg-orange-600 px-3 py-1.5 text-xs text-white hover:bg-orange-700"
                >
                    <Eye className="mr-1 inline-block h-4 w-4" />
                    Xem
                </button>
            </td>
        </tr>
    );
}
