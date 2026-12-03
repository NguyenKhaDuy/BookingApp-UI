import React from 'react';

export default function StatCard({ label, value, icon: Icon, color }) {
    return (
        <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`shrink-0 rounded-xl p-2.5 ${color}`}>
                <Icon size={20} />
            </div>
            <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
            </div>
        </div>
    );
}
