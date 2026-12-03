import React from 'react';
import NotificationRow from './NotificationRow';
import NotificationPagination from './NotificationPagination';

export default function NotificationTable({
    data,
    selectNotification,
    setDetail,
    openEdit,
    page,
    totalPages,
    loadData,
}) {
    return (
        <div className="overflow-x-auto rounded-xl border shadow-sm">
            <table className="w-full min-w-[720px] table-fixed text-sm">
                <thead className="bg-gray-50 text-gray-700">
                    <tr>
                        <th className="p-3 text-left">Tiêu đề</th>
                        <th className="p-3 text-left">Nội dung</th>
                        <th className="p-3 text-left">Loại</th>
                        <th className="p-3 text-left">Nhân viên tạo</th>
                        <th className="p-3 text-left">Ngày tạo</th>
                        <th className="p-3 text-center">Hành động</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length > 0 ? (
                        data.map((item) => (
                            <NotificationRow
                                key={item.id_notify}
                                {...{ item, selectNotification, setDetail, openEdit }}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} className="py-4 text-center italic text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            <NotificationPagination {...{ page, totalPages, loadData }} />
        </div>
    );
}
