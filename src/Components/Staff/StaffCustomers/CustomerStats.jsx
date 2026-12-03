import React from 'react';
import { Users, UserCheck, UserX, Layers } from 'lucide-react';
import { getStatus } from './customerUtils ';
export default function CustomerStats({ customers, totalPages }) {
    const active = customers.filter((c) => getStatus(c) === 'ACTIVE').length;
    const items = [
        ['Khách hàng trên trang', customers.length, Users, 'bg-blue-50 text-blue-600'],
        ['Đang hoạt động', active, UserCheck, 'bg-emerald-50 text-emerald-600'],
        ['Trạng thái khác', customers.length - active, UserX, 'bg-red-50 text-red-500'],
        ['Tổng số trang', totalPages, Layers, 'bg-orange-50 text-orange-600'],
    ];
    return (
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {items.map(([label, value, Icon, color]) => (
                <div
                    key={label}
                    className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                    <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">{label}</p>
                        <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
                    </div>
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
                        <Icon size={20} />
                    </div>
                </div>
            ))}
        </div>
    );
}
