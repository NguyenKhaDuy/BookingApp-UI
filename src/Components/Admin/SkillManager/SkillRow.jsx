import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';
export default function SkillRow({ item, openEdit, openDeleteConfirm }) {
    return (
        <tr key={item.id_skill} className="border-b hover:bg-gray-50">
            <td className="p-3">{item.id_skill}</td>
            <td className="p-3 font-medium">{item.skill_name}</td>
            <td className="p-3">{item.created_at || '-'}</td>
            <td className="flex justify-center gap-3 px-4 py-2">
                <button onClick={() => openEdit(item)} className="rounded-md p-2 text-orange-600 hover:bg-orange-50">
                    <Edit3 className="h-4 w-4" />
                </button>

                <button
                    onClick={() => openDeleteConfirm(item.id_skill)}
                    className="rounded-md p-2 text-red-500 hover:bg-red-50"
                >
                    <Trash2 className="h-4 w-4" />
                </button>
            </td>
        </tr>
    );
}
