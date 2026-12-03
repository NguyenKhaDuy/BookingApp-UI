import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';

export default function StatusRow({ item, openEdit, openDeleteConfirm }) {
    return (
        <tr key={item.id_status} className="border-b hover:bg-gray-50">
            <td className="p-3">{item.id_status}</td>
            <td className="p-3 font-medium">{item.nameStatus}</td>
            <td className="p-3">{item.description || '-'}</td>
            <td className="p-3">{item.created_at || '-'}</td>
            <td className="flex justify-center gap-3 px-4 py-2">
                <button onClick={() => openEdit(item)} className="rounded-md p-2 text-orange-600 hover:bg-orange-50">
                    <Edit3 size={18} />
                </button>

                <button
                    onClick={() => openDeleteConfirm(item.id_status)}
                    className="rounded-md p-2 text-red-500 hover:bg-red-50"
                >
                    <Trash2 size={18} />
                </button>
            </td>
        </tr>
    );
}
