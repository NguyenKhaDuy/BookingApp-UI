import React from 'react';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import logo from '../../../assets/logo.png';

export default function SidebarHeader({ open, setOpen }) {
    return (
        <>
            <div
                className={`flex h-20 shrink-0 items-center border-b border-slate-100 ${open ? 'justify-between px-4' : 'justify-center'}`}
            >
                <div className="flex min-w-0 items-center gap-3">
                    <img src={logo} alt="KingTech" className="h-11 w-11 shrink-0 rounded-xl object-contain" />
                    {open && (
                        <div className="min-w-0">
                            <h2 className="truncate text-lg font-bold text-orange-600">KingTech</h2>
                            <p className="text-xs font-medium text-slate-400">STAFF PORTAL</p>
                        </div>
                    )}
                </div>
                {open && (
                    <button
                        type="button"
                        aria-label="Thu gọn menu"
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
                    aria-label="Mở menu"
                    onClick={() => setOpen(true)}
                    className="mx-auto mt-3 rounded-lg p-3 text-slate-500 hover:bg-orange-50 hover:text-orange-600"
                >
                    <PanelLeftOpen size={21} />
                </button>
            )}
        </>
    );
}
