import React from 'react';
import { menuGroups } from './menuGroups';
import SidebarMenuItem from './SidebarMenuItem';

export default function SidebarMenu({ active, setActive, open }) {
    return (
        <nav className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-5">
            {menuGroups.map((group) => (
                <div key={group.title} className="mb-6">
                    {open && (
                        <p className="mb-3 px-3 text-[10px] font-bold tracking-wider text-slate-400">{group.title}</p>
                    )}
                    <div className="space-y-1.5">
                        {group.items.map((item) => (
                            <SidebarMenuItem
                                key={item.key}
                                item={item}
                                selected={active === item.key}
                                setActive={setActive}
                                open={open}
                            />
                        ))}
                    </div>
                </div>
            ))}
        </nav>
    );
}
