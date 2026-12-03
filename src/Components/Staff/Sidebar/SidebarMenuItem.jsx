import React from 'react';

export default function SidebarMenuItem({ item, selected, setActive, open }) {
    const Icon = item.icon;
    return (
        <button
            type="button"
            title={item.label}
            aria-current={selected ? 'page' : undefined}
            onClick={() => setActive(item.key)}
            className={`flex w-full items-center rounded-xl py-3 text-sm font-medium transition-all ${open ? 'gap-3 px-3' : 'justify-center px-2'} ${selected ? 'bg-orange-600 text-white shadow-sm' : 'text-slate-600 hover:bg-orange-50 hover:text-orange-600'}`}
        >
            <Icon size={20} className="shrink-0" />
            {open && <span className="truncate">{item.label}</span>}
        </button>
    );
}
