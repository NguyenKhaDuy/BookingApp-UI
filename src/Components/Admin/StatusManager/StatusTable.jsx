import React from 'react';
import StatusRow from './StatusRow';

export default function StatusTable({ statuses, loading, openEdit, openDeleteConfirm }) {
    return (
        <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-700">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">Tên trạng thái</th>
                        <th className="p-3">Mô tả</th>
                        <th className="p-3">Ngày tạo</th>
                        <th className="p-3 text-center">Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={5} className="p-4 text-center">
                                Đang tải...
                            </td>
                        </tr>
                    ) : statuses.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="p-4 text-center text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    ) : (
                        statuses.map((item) => (
                            <StatusRow
                                key={item.id_status}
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
