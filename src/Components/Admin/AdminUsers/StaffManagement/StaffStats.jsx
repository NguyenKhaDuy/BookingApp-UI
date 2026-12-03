import {
    Users,
    UserCheck,
    UserX,
    Building2,
} from 'lucide-react';
import { isActive } from "./staffUtils";
export default function StaffStats({ staffs, totalPages }) {
    const active = staffs.filter((staff) => isActive(staff.statusAccount)).length;

    const stats = [
        {
            title: 'Nhân viên trên trang',
            value: staffs.length,
            icon: Users,
            color: 'text-blue-600',
            background: 'bg-blue-50',
        },
        {
            title: 'Đang hoạt động',
            value: active,
            icon: UserCheck,
            color: 'text-emerald-600',
            background: 'bg-emerald-50',
        },
        {
            title: 'Trạng thái khác',
            value: staffs.length - active,
            icon: UserX,
            color: 'text-red-500',
            background: 'bg-red-50',
        },
        {
            title: 'Tổng số trang',
            value: totalPages,
            icon: Building2,
            color: 'text-orange-600',
            background: 'bg-orange-50',
        },
    ];

    return (
        <div className="grid min-w-0 grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">{item.title}</p>

                                <h3 className="mt-1 text-2xl font-bold text-slate-900">{item.value}</h3>
                            </div>

                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${item.background}`}
                            >
                                <Icon size={23} className={item.color} />
                            </div>
                        </div>

                        <p className="mt-3 text-xs text-slate-400">Dữ liệu quản lý nhân viên</p>
                    </div>
                );
            })}
        </div>
    );
}
