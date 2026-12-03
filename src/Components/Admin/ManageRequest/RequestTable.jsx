import React from 'react';
import RequestRow from './RequestRow.jsx';
export default function RequestTable({ loading, filteredRequests, setDetail, setOpen }) {
    return (
        <div className="rounded-lg border bg-white shadow">
            <table className="w-full text-sm">
                <thead className="bg-gray-100 text-xs uppercase text-gray-600">
                    <tr>
                        <th className="px-4 py-3 text-left">Mã</th>
                        <th className="px-4 py-3 text-left">Khách hàng</th>
                        <th className="px-4 py-3 text-left">Dịch vụ</th>
                        <th className="px-4 py-3 text-left">Ngày hẹn</th>
                        <th className="px-4 py-3 text-left">KTV</th>
                        <th className="px-4 py-3 text-left">Trạng thái</th>
                        <th className="px-4 py-3 text-center">Thao tác</th>
                    </tr>
                </thead>

                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="7" className="py-4 text-center">
                                Loading...
                            </td>
                        </tr>
                    ) : filteredRequests.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="py-4 text-center italic text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    ) : (
                        filteredRequests.map((r) => (
                            <RequestRow key={r.id_request} r={r} setDetail={setDetail} setOpen={setOpen} />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
