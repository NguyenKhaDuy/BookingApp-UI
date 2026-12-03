import React from 'react';
import { Eye } from 'lucide-react';
import RequestStatusBadge from './RequestStatusBadge.jsx';
export default function RequestRow({ r, setDetail, setOpen }) {
    return (
        <tr key={r.id_request} className="border-b hover:bg-gray-50">
            <td className="px-4 py-3">{r.id_request}</td>
            <td className="px-4 py-3">{r.customer?.full_name}</td>
            <td className="px-4 py-3">{r.name_service}</td>
            <td className="px-4 py-3">
                {r.scheduled_date} {r.scheduled_time}
            </td>
            <td className="px-4 py-3">{r.technicicanDTO?.full_name || 'Chưa gán'}</td>
            <td className="px-4 py-3">
                <RequestStatusBadge status={r.status_code} />
            </td>
            <td className="px-4 py-3 text-center">
                <button
                    onClick={() => {
                        setDetail(r);
                        setOpen(true);
                    }}
                    className="mx-auto flex items-center gap-1 rounded bg-orange-500 px-3 py-1 text-xs text-white hover:bg-orange-600"
                >
                    <Eye size={14} /> Chi tiết
                </button>
            </td>
        </tr>
    );
}
