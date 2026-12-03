import React from 'react';
import { Eye, Edit3 } from 'lucide-react';
import NotificationTypeBadge from './NotificationTypeBadge';

export default function NotificationRow({ item, selectNotification, setDetail, openEdit }) {
    return (
        <tr
            key={item.id_notify}
            className="cursor-pointer border-t transition hover:bg-orange-50"
            onClick={() => selectNotification(item)}
        >
            <td className="p-3">{item.title}</td>
            <td className="max-w-[240px] overflow-hidden text-ellipsis whitespace-nowrap p-3">{item.message}</td>
            <td className="p-3">
                <NotificationTypeBadge t={item.type} />
            </td>
            <td className="min-w-0 p-3">
                <p className="break-words font-medium">{item.staffName || 'Chưa có thông tin'}</p>
                <p className="break-all text-xs text-gray-500">{item.idStaff || '—'}</p>
            </td>
            <td className="break-words p-3">{item.created_at || '—'}</td>

            <td className="p-3">
                <div className="flex flex-wrap justify-center gap-2">
                    <button
                        title="Xem chi tiết"
                        aria-label="Xem chi tiết"
                        onClick={(e) => {
                            e.stopPropagation();
                            setDetail(item);
                        }}
                        className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                    >
                        <Eye size={18} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            openEdit(item);
                        }}
                        className="rounded-md p-2 text-orange-600 hover:bg-orange-50"
                    >
                        <Edit3 size={18} />
                    </button>
                </div>
            </td>
        </tr>
    );
}
