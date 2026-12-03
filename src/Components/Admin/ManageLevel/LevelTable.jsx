import React from 'react';
import LevelRow from './LevelRow';
export default function LevelTable({ levels, handleEdit, setConfirmDeleteId }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-md">
            <table className="w-full text-sm">
                <thead className="border-b bg-gray-50 text-xs uppercase text-gray-600">
                    <tr>
                        <th className="px-6 py-3 text-left">ID</th>
                        <th className="px-6 py-3 text-left">Level</th>
                        <th className="px-6 py-3 text-left">Mô tả</th>
                        <th className="px-6 py-3 text-left">Ngày tạo</th>
                        <th className="px-6 py-3 text-left">Ngày cập nhật</th>
                        <th className="px-6 py-3 text-center">Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {levels.length > 0 ? (
                        levels.map((lv) => (
                            <LevelRow
                                key={lv.id_level}
                                lv={lv}
                                handleEdit={handleEdit}
                                setConfirmDeleteId={setConfirmDeleteId}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="py-4 text-center italic text-gray-400">
                                Không có dữ liệu
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
