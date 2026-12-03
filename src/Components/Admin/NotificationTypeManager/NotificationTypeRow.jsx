import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
export default function NotificationTypeRow({ item, openEdit, setConfirmDelete }) {
    return (
        <tr key={item.id} className="border-t transition hover:bg-gray-50">
            <td className="p-3 font-medium">{item.type}</td>
            <td className="max-w-[260px] overflow-hidden text-ellipsis whitespace-nowrap p-3">{item.description}</td>
            <td className="p-3">{item.created_at || '---'}</td>
            <td className="flex justify-center gap-2 p-3">
                <button onClick={() => openEdit(item)} className="rounded-md p-2 text-orange-600 hover:bg-orange-50">
                    <Edit3 size={18} />
                </button>
                <button
                    onClick={() => setConfirmDelete({ open: true, id: item.id })}
                    className="rounded-md p-2 text-red-500 hover:bg-red-50"
                >
                    <Trash2 size={18} />
                </button>
            </td>
        </tr>
    );
}
