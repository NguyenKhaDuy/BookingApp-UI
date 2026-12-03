import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
export default function PaymentMethodRow({ item, openEdit, openDeleteConfirm }) {
    return (
        <tr key={item.id_method} className="border-b hover:bg-gray-50">
            <td className="p-3">{item.id_method}</td>
            <td className="p-3 font-medium">{item.name_method}</td>
            <td className="p-3">{item.code}</td>
            <td className="p-3">
                {item.iconBase64 ? (
                    <img src={`data:image/png;base64,${item.iconBase64}`} className="h-8 w-8 rounded" />
                ) : (
                    <span className="text-xs italic text-gray-400">No Icon</span>
                )}
            </td>
            <td className="flex justify-center gap-2 p-3">
                <button onClick={() => openEdit(item)} className="rounded-md p-2 text-orange-600 hover:bg-orange-50">
                    <Edit3 size={18} />
                </button>

                <button
                    onClick={() => openDeleteConfirm(item.id_method)}
                    className="rounded-md p-2 text-red-500 hover:bg-red-50"
                >
                    <Trash2 size={18} />
                </button>
            </td>
        </tr>
    );
}
