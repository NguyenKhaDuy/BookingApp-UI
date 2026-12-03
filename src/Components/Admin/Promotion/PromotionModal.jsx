import React from 'react';
import { Gift, X } from 'lucide-react';

export default function PromotionModal({ title, children, onClose, busy, compact }) {
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm"
            onClick={() => !busy && onClose()}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onClick={(e) => e.stopPropagation()}
                className={`flex max-h-[92vh] w-full min-w-0 ${compact ? 'max-w-md' : 'max-w-3xl'} flex-col overflow-hidden rounded-3xl bg-white shadow-2xl`}
            >
                <header className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                            <Gift size={22} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                            <p className="text-xs text-slate-500">Quản lý ưu đãi KingTech</p>
                        </div>
                    </div>
                    <button type="button" disabled={busy} onClick={onClose} aria-label="Đóng">
                        <X size={20} />
                    </button>
                </header>
                <div className="min-h-0 overflow-y-auto p-5">{children}</div>
            </section>
        </div>
    );
}
