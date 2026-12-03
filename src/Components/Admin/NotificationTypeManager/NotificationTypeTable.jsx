import React from 'react';
import NotificationTypeRow from './NotificationTypeRow';
import NotificationTypePagination from './NotificationTypePagination';
export default function NotificationTypeTable({ data, openEdit, setConfirmDelete, page, totalPages, loadData }) {
    return (
        <div className="overflow-hidden rounded-xl border shadow-sm">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-700">
                    <tr>
                        <th className="p-3 text-left">Loại</th>
                        <th className="p-3 text-left">Mô tả</th>
                        <th className="p-3 text-left">Ngày tạo</th>
                        <th className="p-3 text-center">Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {data.length > 0 ? (
                        data.map((item) => (
                            <NotificationTypeRow
                                key={item.id}
                                item={item}
                                openEdit={openEdit}
                                setConfirmDelete={setConfirmDelete}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="p-4 text-center text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
            <NotificationTypePagination page={page} totalPages={totalPages} loadData={loadData} />
        </div>
    );
}
