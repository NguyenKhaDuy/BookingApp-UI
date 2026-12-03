import React from 'react';

export default function EmptyState({ icon: Icon, text, spin, children }) {
    return (
        <div className="flex flex-col items-center gap-3 px-4 py-14 text-center">
            <div className="rounded-full bg-slate-100 p-4 text-slate-400">
                <Icon size={28} className={spin ? 'animate-spin text-orange-500' : ''} />
            </div>
            <p className="break-words text-sm text-slate-500">{text}</p>
            {children}
        </div>
    );
}
