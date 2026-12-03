import React from 'react';
import { UserRound } from 'lucide-react';
export default function StaffInfo({ item }) {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
                marginTop: 8,
                padding: 10,
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                minWidth: 0,
            }}
        >
            <UserRound size={17} color="#f97316" style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0, overflowWrap: 'anywhere', fontSize: 13 }}>
                <div>
                    Nhân viên: <strong>{item.staffName || 'Chưa có thông tin'}</strong>
                </div>
                <div style={{ color: '#64748b', marginTop: 4 }}>
                    ID nhân viên: {item.idStaff || 'Chưa có thông tin'}
                </div>
            </div>
        </div>
    );
}
