import {
    UserPlus,
    ChevronRight,
} from 'lucide-react';
export default function StaffHeader({setModal}) {
return (
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
                        <span>Quản trị hệ thống</span>
                        <ChevronRight size={13} />
                        <span>Người dùng</span>
                        <ChevronRight size={13} />
                        <span className="text-orange-600">Nhân viên</span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Quản lý nhân viên</h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Quản lý hồ sơ, tài khoản và thông tin công việc của nhân viên KingTech.
                    </p>
                </div>

                <button
                    onClick={() => setModal('add')}
                    className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 active:scale-[0.98]"
                >
                    <UserPlus size={19} />
                    Thêm nhân viên
                </button>
            </div>
);
}
