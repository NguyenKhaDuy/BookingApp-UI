import React from 'react';
import SkillRow from './SkillRow';
export default function SkillTable({ skills, loading, openEdit, openDeleteConfirm }) {
    return (
        <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-700">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">Tên kỹ năng</th>
                        <th className="p-3">Ngày tạo</th>
                        <th className="p-3 text-center">Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={4} className="p-4 text-center">
                                Đang tải...
                            </td>
                        </tr>
                    ) : skills.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="p-4 text-center text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    ) : (
                        skills.map((item) => (
                            <SkillRow
                                key={item.id_skill}
                                item={item}
                                openEdit={openEdit}
                                openDeleteConfirm={openDeleteConfirm}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
