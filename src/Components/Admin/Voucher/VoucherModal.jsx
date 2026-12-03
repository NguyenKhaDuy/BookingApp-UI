import React from "react";
import { TicketPercent, X } from 'lucide-react';
export default function VoucherModal({ title, subtitle, children, close, busy }) {
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
            onClick={() => !busy && close()}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
                <header className="flex items-center gap-3 border-b border-slate-100 p-5">
                    <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                        <TicketPercent size={24} />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-lg font-bold">{title}</h2>
                        <p className="text-xs text-slate-500">{subtitle}</p>
                    </div>
                    <button disabled={busy} onClick={close} aria-label="Đóng">
                        <X size={22} />
                    </button>
                </header>
                <div className="overflow-y-auto p-5">{children}</div>
            </section>
        </div>
    );
}
