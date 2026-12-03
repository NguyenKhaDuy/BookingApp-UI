import React from 'react';

export default function Section({ title, icon: Icon, children }) {
    return (
        <section className="mt-5">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                <Icon size={18} className="text-orange-500" />
                {title}
            </h3>
            {children}
        </section>
    );
}
