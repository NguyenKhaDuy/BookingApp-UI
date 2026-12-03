import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    ClipboardList,
    Users,
    Wrench,
    MessageSquareText,
    Bell,
    BrainCircuit,
    UserRoundCog,
    LogOut,
    PanelLeftClose,
    PanelLeftOpen,
} from 'lucide-react';

import logo from '../../../assets/logo.png';
import { UserContext } from '../../../Context/UserContext';

const menuGroups = [
    {
        title: 'TỔNG QUAN',
        items: [
            {
                key: 'dashboard',
                label: 'Trang tổng quan',
                icon: LayoutDashboard,
            },
        ],
    },
    {
        title: 'QUẢN LÝ VẬN HÀNH',
        items: [
            {
                key: 'users-customer',
                label: 'Khách hàng',
                icon: Users,
            },
            {
                key: 'users-technician',
                label: 'Kỹ thuật viên',
                icon: Wrench,
            },
            {
                key: 'manage-feedback',
                label: 'Phản hồi khách hàng',
                icon: MessageSquareText,
            },
            {
                key: 'manage-notification',
                label: 'Thông báo',
                icon: Bell,
            },
        ],
    },
    {
        title: 'TRÍ TUỆ NHÂN TẠO',
        items: [
            {
                key: 'ai-examples',
                label: 'Quản lý AI ChatBot',
                icon: BrainCircuit,
            },
        ],
    },
    {
        title: 'TÀI KHOẢN',
        items: [
            {
                key: 'staff-profile',
                label: 'Thông tin cá nhân',
                icon: UserRoundCog,
            },
        ],
    },
];

export default function StaffSidebar({
    active,
    setActive,
    open,
    setOpen,
}) {
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('staffActiveMenu');

        document.cookie =
            'token=; Max-Age=0; path=/';

        setUser(null);

        navigate('/login', {
            replace: true,
        });
    };

    return (
        <aside
            className={`flex h-screen shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white transition-all duration-300 ${
                open ? 'w-64' : 'w-20'
            }`}
        >
            {/* LOGO */}
            <div
                className={`flex h-20 shrink-0 items-center border-b border-slate-100 ${
                    open
                        ? 'justify-between px-4'
                        : 'justify-center'
                }`}
            >
                <div className="flex min-w-0 items-center gap-3">
                    <img
                        src={logo}
                        alt="KingTech"
                        className="h-11 w-11 shrink-0 rounded-xl object-contain"
                    />

                    {open && (
                        <div className="min-w-0">
                            <h2 className="truncate text-lg font-bold text-orange-600">
                                KingTech
                            </h2>

                            <p className="text-xs font-medium text-slate-400">
                                STAFF PORTAL
                            </p>
                        </div>
                    )}
                </div>

                {open && (
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-orange-50 hover:text-orange-600"
                    >
                        <PanelLeftClose size={20} />
                    </button>
                )}
            </div>

            {!open && (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="mx-auto mt-3 rounded-lg p-3 text-slate-500 hover:bg-orange-50 hover:text-orange-600"
                >
                    <PanelLeftOpen size={21} />
                </button>
            )}

            {/* MENU */}
            <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-5">
                {menuGroups.map((group) => (
                    <div
                        key={group.title}
                        className="mb-6"
                    >
                        {open && (
                            <p className="mb-3 px-3 text-[10px] font-bold tracking-wider text-slate-400">
                                {group.title}
                            </p>
                        )}

                        <div className="space-y-1.5">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const selected =
                                    active === item.key;

                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        title={item.label}
                                        onClick={() =>
                                            setActive(item.key)
                                        }
                                        className={`flex w-full items-center rounded-xl py-3 text-sm font-medium transition-all ${
                                            open
                                                ? 'gap-3 px-3'
                                                : 'justify-center px-2'
                                        } ${
                                            selected
                                                ? 'bg-orange-600 text-white shadow-sm'
                                                : 'text-slate-600 hover:bg-orange-50 hover:text-orange-600'
                                        }`}
                                    >
                                        <Icon
                                            size={20}
                                            className="shrink-0"
                                        />

                                        {open && (
                                            <span className="truncate">
                                                {item.label}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* ĐĂNG XUẤT */}
            <div className="shrink-0 border-t border-slate-100 p-3">
                <button
                    type="button"
                    onClick={handleLogout}
                    title="Đăng xuất"
                    className={`flex w-full items-center rounded-xl bg-red-50 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 ${
                        open
                            ? 'gap-3 px-4'
                            : 'justify-center'
                    }`}
                >
                    <LogOut
                        size={20}
                        className="shrink-0"
                    />

                    {open && <span>Đăng xuất</span>}
                </button>
            </div>
        </aside>
    );
}