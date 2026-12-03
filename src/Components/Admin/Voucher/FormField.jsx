import React from "react";

export default function FormField({ label, children }) {
    return (
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
            <span>{label}</span>
            {children}
        </label>
    );
}
