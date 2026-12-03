import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
export default function LevelRow({ lv, handleEdit, setConfirmDeleteId }) {
    return (
        <tr key={lv.id_level} className="border-b transition hover:bg-gray-50">
            <td className="px-6 py-3">{lv.id_level}</td>
            <td className="px-6 py-3 font-medium">{lv.level}</td>
            <td className="px-6 py-3">{lv.description}</td>
            <td className="px-6 py-3">{lv.created_at}</td>
            <td className="px-6 py-3">{lv.updated_at}</td>
            <td className="flex items-center justify-center gap-3 px-6 py-3">
                <button
                    onClick={() => handleEdit(lv)}
                    className="rounded-full p-1.5 text-orange-600 transition hover:bg-blue-50"
                >
                    <Edit3 className="h-4 w-4" />
                </button>
                <button
                    onClick={() => setConfirmDeleteId(lv.id_level)}
                    className="rounded bg-red-50 p-2 text-red-600 hover:bg-red-100"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </td>
        </tr>
    );
}
