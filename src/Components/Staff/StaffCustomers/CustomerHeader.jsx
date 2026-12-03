import React from 'react';

export default function CustomerHeader({}) {
    return (
        <header className="mb-5">
            <p className="mb-2 text-xs font-medium text-slate-400">
                Quản trị hệ thống / Người dùng / <span className="text-orange-600">Khách hàng</span>
            </p>
            <h1 className="text-2xl font-bold text-slate-900">Quản lý khách hàng</h1>
            <p className="mt-1 text-sm text-slate-500">Theo dõi hồ sơ và trạng thái tài khoản khách hàng KingTech.</p>
        </header>
    );
}
