import StaffCustomers from '../../../Components/Staff/StaffCustomers/StaffCustomers';
import StaffTechnicians from '../../../Components/Staff/StaffTechnicians/StaffTechnicians';
import ManageFeedback from '../../../Components/Admin/ManageFeedback/ManageFeedback';
import NotificationManager from '../../../Components/Staff/NotificationManager/NotificationManager';
import AiAdminPage from '../../../Components/Admin/AiAdmin/AiAdminPage';
import StaffProfile from '../../../Components/Staff/StaffProfile/StaffProfile';

import {
    ClipboardList,
    Users,
    Wrench,
    MessageSquareText,
    Bell,
    BrainCircuit,
    ArrowRight,
} from 'lucide-react';

const features = [
    {
        key: 'manage-requests',
        title: 'Yêu cầu sửa chữa',
        description: 'Theo dõi và xử lý yêu cầu của khách hàng.',
        icon: ClipboardList,
        color: 'bg-orange-50 text-orange-600',
    },
    {
        key: 'users-customer',
        title: 'Khách hàng',
        description: 'Tra cứu thông tin khách hàng.',
        icon: Users,
        color: 'bg-blue-50 text-blue-600',
    },
    {
        key: 'users-technician',
        title: 'Kỹ thuật viên',
        description: 'Theo dõi thông tin và hoạt động của thợ.',
        icon: Wrench,
        color: 'bg-emerald-50 text-emerald-600',
    },
    {
        key: 'manage-feedback',
        title: 'Phản hồi khách hàng',
        description: 'Tiếp nhận và xử lý phản hồi.',
        icon: MessageSquareText,
        color: 'bg-purple-50 text-purple-600',
    },
    {
        key: 'manage-notification',
        title: 'Thông báo',
        description: 'Quản lý thông báo của hệ thống.',
        icon: Bell,
        color: 'bg-amber-50 text-amber-600',
    },
    {
        key: 'ai-examples',
        title: 'Hỗ trợ AI',
        description: 'Kiểm duyệt dữ liệu và hỗ trợ chatbot.',
        icon: BrainCircuit,
        color: 'bg-cyan-50 text-cyan-600',
    },
];

function StaffDashboard({ setActive }) {
    return (
        <div className="w-full min-w-0 space-y-6">
            {/* BANNER */}
            <div className="w-full rounded-2xl bg-gradient-to-r from-orange-600 to-orange-400 p-6 text-white shadow-sm md:p-8">
                <p className="mb-2 text-xs font-semibold tracking-widest text-orange-100">
                    KINGTECH STAFF
                </p>

                <h1 className="text-2xl font-bold md:text-3xl">
                    Tổng quan vận hành
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-orange-50">
                    Quản lý hoạt động dịch vụ và hỗ trợ
                    khách hàng trên hệ thống KingTech.
                </p>
            </div>

            {/* TIÊU ĐỀ */}
            <div>
                <h2 className="text-xl font-bold text-slate-800">
                    Chức năng quản lý
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Chọn chức năng để bắt đầu công việc.
                </p>
            </div>

            {/* DANH SÁCH CHỨC NĂNG */}
            <div
                className="grid w-full min-w-0 gap-4"
                style={{
                    gridTemplateColumns:
                        'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                }}
            >
                {features.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            type="button"
                            key={item.key}
                            onClick={() => setActive(item.key)}
                            className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
                        >
                            <div className="flex w-full items-center justify-between gap-3">
                                <div
                                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                                >
                                    <Icon size={24} />
                                </div>

                                <ArrowRight
                                    size={19}
                                    className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-orange-500"
                                />
                            </div>

                            <h3 className="mt-5 break-words font-bold text-slate-800">
                                {item.title}
                            </h3>

                            <p className="mt-2 break-words text-sm leading-relaxed text-slate-500">
                                {item.description}
                            </p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default function StaffHome({ active, setActive }) {
    switch (active) {
        case 'dashboard':
            return <StaffDashboard setActive={setActive} />;

        case 'users-customer':
            return <StaffCustomers />;

        case 'users-technician':
            return <StaffTechnicians />;

        case 'manage-feedback':
            return <ManageFeedback />;

        case 'manage-notification':
            return <NotificationManager />;

        case 'staff-profile':
            return <StaffProfile/>

        case 'ai-examples':
            return (
                <AiAdminPage
                    key="examples"
                    initialTab="examples"
                />
            );
        default:
            return <StaffDashboard setActive={setActive} />;
    }
}