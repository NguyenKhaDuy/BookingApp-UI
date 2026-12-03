
import {
    Menu,
    ClipboardList,
    Users,
    ChevronDown,
    User,
    Wrench,
    MapPin,
    Bell,
    KeyRound,
    Shield,
    ListChecks,
    Layers,
    FileWarning,
    BadgeInfo,
    Grid2X2,
    LogOut,
    CreditCard,
    BrainCircuit,
    MessageSquareText,
    BookOpen,
    Tags,
    TicketPercent, 
    Gift,
    UserRoundCog
} from 'lucide-react';

import logo from '../../../assets/logo.png';
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../../../Context/UserContext';
import { useNavigate } from 'react-router-dom';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';

export default function AdminSidebar({
    active,
    setActive,
    open,
    setOpen,
}) {
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);
    const [loading, setLoading] = useState(false);

    const menu = [
    {
        key: 'dashboard',
        label: 'Dashboard',
        icon: ClipboardList,
    },
    {
        key: 'manage-ai',
        label: 'Quản lý AI',
        icon: BrainCircuit,
        submenu: [
            {
                key: 'ai-intents',
                label: 'Quản lý Intent',
                icon: Tags,
            },
            {
                key: 'ai-examples',
                label: 'Intent Example',
                icon: MessageSquareText,
            },
            {
                key: 'ai-knowledge',
                label: 'AI Knowledge',
                icon: BookOpen,
            },
        ],
    },
    {
    key: 'users',
    label: 'Người dùng',
    icon: Users,
    submenu: [
        {
            key: 'users-customer',
            label: 'Khách hàng',
            icon: User,
        },
        {
            key: 'users-technician',
            label: 'Thợ',
            icon: Wrench,
        },
        {
            key: 'users-staff',
            label: 'Nhân viên',
            icon: UserRoundCog,
        },
    ],
},
    {
        key: 'manage-level',
        label: 'Quản lí Level',
        icon: Layers,
    },
    {
        key: 'manage-feedback',
        label: 'Quản lí Feedback',
        icon: BadgeInfo,
    },
    {
        key: 'manage-requests',
        label: 'Quản lí Yêu cầu',
        icon: FileWarning,
    },
    {
        key: 'manage-location',
        label: 'Quản lí Vị trí',
        icon: MapPin,
    },
    {
        key: 'manage-notification',
        label: 'Quản lí Thông báo',
        icon: Bell,
    },
    {
        key: 'manage-notification-type',
        label: 'Loại Thông báo',
        icon: Bell,
    },
    {
        key: 'manage-otp',
        label: 'Quản lí OTP',
        icon: KeyRound,
    },
    {
        key: 'manage-payment-method',
        label: 'PT Thanh toán',
        icon: CreditCard,
    },
    {
        key: 'manage-voucher',
        label: 'Quản lí Voucher',
        icon: TicketPercent,
    },
    {
        key: 'manage-promotion',
        label: 'Quản lí khuyến mãi',
        icon: Gift,
    },
    {
        key: 'manage-role',
        label: 'Quản lí Role',
        icon: Shield,
    },
    {
        key: 'manage-service',
        label: 'Quản lí dịch vụ',
        icon: Grid2X2,
    },
    {
        key: 'manage-skill',
        label: 'Quản lí kĩ năng',
        icon: Wrench,
    },
    {
        key: 'manage-status',
        label: 'Quản lí trạng thái',
        icon: ListChecks,
    },
];
    const [openSubmenus, setOpenSubmenus] = useState({});

    useEffect(() => {
        const parent = menu.find((item) =>
            item.submenu?.some((sub) => sub.key === active)
        );

        if (parent) {
            setOpenSubmenus((prev) => ({
                ...prev,
                [parent.key]: true,
            }));
        }
    }, [active]);

    const toggleSubmenu = (key) => {
        if (!open) {
            setOpen(true);
        }

        setOpenSubmenus((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const handleSelect = (key) => {
        setActive(key);
    };

    const handleLogout = () => {
        setLoading(true);

        localStorage.removeItem('user');
        document.cookie =
            'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';

        setUser(null);
        navigate('/login', { replace: true });
    };

    return (
        <div
            className={`
                ${open ? 'w-64' : 'w-20'}
                bg-white border-r shadow-sm
                h-screen fixed top-0 left-0
                flex flex-col transition-all duration-300
                z-40
            `}
        >
            {/* Header */}
            <div
                className={`
                    flex items-center gap-3 border-b
                    ${open ? 'p-4' : 'p-2'}
                    flex-none
                `}
            >
                <img
                    src={logo}
                    alt="KingTech"
                    className="w-10 h-10 object-contain"
                />

                {open && (
                    <h1 className="text-xl font-semibold text-orange-500">
                        King Tech
                    </h1>
                )}
            </div>

            {/* Menu */}
            <div className="flex-1 overflow-y-auto px-3 py-4 custom-scroll">
                {menu.map((item) => {
                    const Icon = item.icon;
                    const hasSubmenu = Boolean(item.submenu);

                    const childActive = item.submenu?.some(
                        (sub) => sub.key === active
                    );

                    const isActive =
                        active === item.key || childActive;

                    const isExpanded =
                        Boolean(openSubmenus[item.key]);

                    return (
                        <div key={item.key} className="mb-1">
                            <button
                                type="button"
                                title={!open ? item.label : undefined}
                                onClick={() => {
                                    if (hasSubmenu) {
                                        toggleSubmenu(item.key);
                                    } else {
                                        handleSelect(item.key);
                                    }
                                }}
                                className={`
                                    flex items-center justify-between
                                    p-3 rounded-lg w-full
                                    transition-colors text-left
                                    ${
                                        isActive
                                            ? 'bg-orange-200 text-orange-700 font-medium'
                                            : 'text-gray-700 hover:bg-orange-100'
                                    }
                                `}
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <Icon size={20} className="flex-shrink-0" />

                                    {open && (
                                        <span className="truncate">
                                            {item.label}
                                        </span>
                                    )}
                                </div>

                                {hasSubmenu && open && (
                                    <ChevronDown
                                        size={18}
                                        className={`
                                            flex-shrink-0 transition-transform
                                            ${isExpanded ? 'rotate-180' : ''}
                                        `}
                                    />
                                )}
                            </button>

                            {hasSubmenu && isExpanded && open && (
                                <div className="ml-7 mt-1 flex flex-col gap-1 border-l-2 border-orange-100 pl-2">
                                    {item.submenu.map((sub) => {
                                        const SubIcon = sub.icon;
                                        const selected = active === sub.key;

                                        return (
                                            <button
                                                key={sub.key}
                                                type="button"
                                                onClick={() =>
                                                    handleSelect(sub.key)
                                                }
                                                className={`
                                                    flex items-center gap-2
                                                    text-sm p-2 rounded-lg
                                                    w-full text-left
                                                    transition-colors
                                                    ${
                                                        selected
                                                            ? 'bg-orange-200 text-orange-700 font-medium'
                                                            : 'text-gray-600 hover:bg-orange-100'
                                                    }
                                                `}
                                            >
                                                <SubIcon
                                                    size={17}
                                                    className="flex-shrink-0"
                                                />
                                                <span>{sub.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}

                {/* Logout */}
                <button
                    type="button"
                    onClick={handleLogout}
                    title={!open ? 'Đăng xuất' : undefined}
                    className="
                        flex items-center gap-3 w-full
                        p-3 mt-3 text-gray-700
                        hover:bg-red-100 hover:text-red-600
                        rounded-lg transition-colors
                    "
                >
                    <LogOut size={20} className="flex-shrink-0" />
                    {open && <span>Đăng xuất</span>}
                </button>
            </div>

            {/* Toggle sidebar */}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="
                    flex-none mx-auto mb-3
                    bg-white border p-2 rounded-full shadow
                    hover:bg-gray-100
                "
            >
                <Menu size={18} />
            </button>

            <LoadingOverlay show={loading} />
        </div>
    );
}
