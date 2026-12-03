import React from 'react';

export default function TechnicianStats({ stats }) {
    return (
        <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map(([label, value, Icon, style]) => (
                <div key={label} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                            <p className="text-xs text-slate-500">{label}</p>
                            <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
                        </div>
                        <div className={`shrink-0 rounded-lg p-2 ${style}`}>
                            <Icon size={20} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
