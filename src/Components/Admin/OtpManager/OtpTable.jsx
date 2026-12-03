import React from 'react';
import OtpRow from './OtpRow';

export default function OtpTable({ list, selectedKeys, toggleSelectAll, toggleSelectOne }) {
    const isAllSelected =
        list.length > 0 && list.every((item) => item.rowKey != null && selectedKeys.includes(item.rowKey));

    const selectAllRef = React.useRef(null);
    React.useEffect(() => {
        if (selectAllRef.current) selectAllRef.current.indeterminate = selectedKeys.length > 0 && !isAllSelected;
    }, [selectedKeys, isAllSelected]);

    return (
        <div className="w-full overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-100 text-xs uppercase text-gray-700">
                    <tr>
                        <th className="px-3 py-3 text-center">
                            <input
                                type="checkbox"
                                ref={selectAllRef}
                                disabled={list.length === 0}
                                checked={isAllSelected}
                                onChange={toggleSelectAll}
                                className="h-5 w-5 cursor-pointer accent-orange-600"
                            />
                        </th>

                        <th className="px-4 py-3">User</th>
                        <th className="px-4 py-3">OTP</th>
                        <th className="px-4 py-3">Trạng thái</th>
                        <th className="px-4 py-3">Hết hạn</th>
                        <th className="px-4 py-3">Tạo lúc</th>
                    </tr>
                </thead>

                <tbody>
                    {list.map((item) => (
                        <OtpRow
                            key={item.rowKey}
                            item={item}
                            selectedKeys={selectedKeys}
                            toggleSelectOne={toggleSelectOne}
                        />
                    ))}

                    {list.length === 0 && (
                        <tr>
                            <td colSpan={6} className="py-4 text-center text-gray-500">
                                Không có dữ liệu
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
