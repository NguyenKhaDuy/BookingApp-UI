import React from 'react';
import { LogOut } from 'lucide-react';

export default function SidebarLogout({ open, handleLogout, loggingOut }) {
    return (
        <div className="shrink-0 border-t border-slate-100 p-3">
            <button
                type="button"
                disabled={loggingOut}
                onClick={handleLogout}
                title="Đăng xuất"
                className={`flex w-full items-center rounded-xl bg-red-50 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50 ${open ? 'gap-3 px-4' : 'justify-center'}`}
            >
                <LogOut size={20} className="shrink-0" />
                {open && <span>{loggingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}</span>}
            </button>
        </div>
    );
}
