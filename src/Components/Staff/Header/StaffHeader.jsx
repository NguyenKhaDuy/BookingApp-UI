import { useContext } from 'react';
import { ShieldCheck } from 'lucide-react';

import avatarDefault from '../../../assets/default-avatar.jpg';
import { UserContext } from '../../../Context/UserContext';

export default function StaffHeader() {
    const { user } = useContext(UserContext);

    // Lấy thông tin người dùng từ localStorage
    let storedUser = null;

    try {
        storedUser = JSON.parse(
            localStorage.getItem('user') || 'null'
        );
    } catch {
        storedUser = null;
    }

    // Lấy họ tên nhân viên
    const fullName =
        user?.full_name ||
        user?.fullName ||
        storedUser?.full_name ||
        'Nhân viên KingTech';

    // Lấy ảnh đại diện
    const avatarBase64 =
        user?.avatarBase64 ||
        storedUser?.avatarBase64;

    // Chuyển Base64 thành đường dẫn ảnh
    const avatarSrc = avatarBase64
        ? avatarBase64.startsWith('data:')
            ? avatarBase64
            : `data:image/jpeg;base64,${avatarBase64}`
        : avatarDefault;

    return (
        <header className="z-30 flex h-20 w-full min-w-0 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 shadow-sm md:px-6">
            <div className="min-w-0 flex-1">
                <h2 className="truncate text-lg font-bold text-slate-800">
                    KingTech Staff
                </h2>

                <p className="hidden truncate text-xs text-slate-500 sm:block">
                    Hệ thống quản lý vận hành
                </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
                <div className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600 lg:flex">
                    <ShieldCheck size={17} />
                    Nhân viên
                </div>

                <div className="hidden h-9 w-px bg-slate-200 md:block" />

                <div className="hidden max-w-[180px] text-right md:block">
                    <p className="truncate text-sm font-semibold text-slate-800">
                        {fullName}
                    </p>

                    <p className="text-xs text-slate-500">
                        STAFF
                    </p>
                </div>

                {/* Ảnh đại diện nhân viên */}
                <img
                    src={avatarSrc}
                    alt="Ảnh đại diện"
                    className="h-11 w-11 shrink-0 rounded-full border-2 border-orange-200 object-cover"
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = avatarDefault;
                    }}
                />
            </div>
        </header>
    );
}