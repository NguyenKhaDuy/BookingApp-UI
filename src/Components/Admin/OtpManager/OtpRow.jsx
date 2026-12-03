import React from 'react';
import OtpUserInfo from './OtpUserInfo';
import OtpStatusBadge from './OtpStatusBadge';

export default function OtpRow({ item, selectedKeys, toggleSelectOne }) {
    const id = item.rowKey;

    const isSelected = id != null && selectedKeys.includes(id);

    return (
        <tr className={`border-b transition-colors ${isSelected ? 'bg-orange-50' : 'hover:bg-gray-50'}`}>
            <td className="px-3 py-3 text-center">
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelectOne(id)}
                    className="h-5 w-5 cursor-pointer accent-orange-600"
                />
            </td>

            <td className="px-4 py-3">
                <OtpUserInfo item={item} />
            </td>

            <td className="px-4 py-3 font-semibold text-gray-800">
                {item.otp_code}
                {!item.canDelete && <div className="text-xs text-red-600">ID không hợp lệ hoặc bị trùng</div>}
            </td>

            <td className="px-4 py-3">
                <OtpStatusBadge status={item.status} />
            </td>

            <td className="px-4 py-3 text-gray-700">{item.expires_at}</td>

            <td className="px-4 py-3 text-gray-700">{item.created_at}</td>
        </tr>
    );
}
