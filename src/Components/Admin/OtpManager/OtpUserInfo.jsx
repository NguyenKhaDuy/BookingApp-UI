import React from 'react';
import { User, Mail } from 'lucide-react';
export default function OtpUserInfo({ item }) {
    return (
        <div className="flex items-center gap-2">
            <User size={16} />
            <div>
                <div className="font-medium text-gray-800">{item.userDTO?.full_name || 'Không có tên'}</div>

                <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Mail size={14} /> {item.userDTO?.email || 'Không có email'}
                </div>

                <div className="text-xs text-gray-400">{item.userDTO?.phone_number || 'Không có SĐT'}</div>
            </div>
        </div>
    );
}
