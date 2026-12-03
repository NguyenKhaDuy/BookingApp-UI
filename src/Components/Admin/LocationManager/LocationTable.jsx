import React from 'react';
import { Edit3, Trash2 } from 'lucide-react';

export default function LocationTable({ loading, filtered, openModal, handleDelete }) {
    return (
        <div className="overflow-hidden rounded-lg bg-white shadow">
            <table className="w-full text-sm">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        <th className="px-4 py-2 text-left">Quận/Huyện</th>
                        <th className="px-4 py-2 text-left">Phường/Xã</th>
                        <th className="px-4 py-2 text-left">Tỉnh/TP</th>
                        <th className="px-4 py-2 text-center">Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {!loading && filtered.length > 0 ? (
                        filtered.map((x) => (
                            <tr key={x.id_location} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-2">{x.district}</td>
                                <td className="px-4 py-2">{x.ward}</td>
                                <td className="px-4 py-2">{x.conscious}</td>
                                <td className="flex justify-center gap-2 p-3">
                                    <button
                                        onClick={() => openModal(x)}
                                        className="rounded-md p-2 text-orange-600 hover:bg-orange-50"
                                    >
                                        <Edit3 size={18} />
                                    </button>

                                    <button
                                        onClick={() => handleDelete(x.id_location)}
                                        className="rounded-md p-2 text-red-500 hover:bg-red-50"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4} className="py-4 text-center text-gray-500">
                                {loading ? 'Đang tải...' : 'Không có dữ liệu'}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
