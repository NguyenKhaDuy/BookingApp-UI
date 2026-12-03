import React from 'react';
import ServiceRow from './ServiceRow';
export default function ServiceTable({ loading, services, page, openEdit, openDeleteConfirm }) {
    return (
        <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-700">
                    <tr>
                        <th className="p-3">#</th>
                        <th className="p-3">Ảnh</th>
                        <th className="p-3">Tên dịch vụ</th>
                        <th className="p-3">Ngày tạo</th>
                        <th className="p-3 text-center">Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={5} className="p-4 text-center">
                                Đang tải...
                            </td>
                        </tr>
                    ) : services.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="p-4 text-center text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    ) : (
                        services.map((item, index) => (
                            <ServiceRow key={item.id_service} {...{ item, index, page, openEdit, openDeleteConfirm }} />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
