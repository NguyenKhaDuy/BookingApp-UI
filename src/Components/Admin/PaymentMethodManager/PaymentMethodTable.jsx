import React from 'react';
import PaymentMethodRow from './PaymentMethodRow';
export default function PaymentMethodTable({ methods, loading, openEdit, openDeleteConfirm }) {
    return (
        <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-700">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">Tên phương thức</th>
                        <th className="p-3">Code</th>
                        <th className="p-3">Icon</th>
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
                    ) : methods.length === 0 ? (
                        <tr>
                            <td colSpan={5} className="p-4 text-center text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    ) : (
                        methods.map((item) => (
                            <PaymentMethodRow
                                key={item.id_method}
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
