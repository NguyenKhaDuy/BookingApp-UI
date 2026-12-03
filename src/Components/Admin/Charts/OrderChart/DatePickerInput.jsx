import React from 'react';

export default function DatePickerInput({ value, onChange }) {
    return (
        <div className="relative">
            <input
                type="text"
                value={value ? value.split('-').reverse().join('/') : ''}
                placeholder="DD/MM/YYYY"
                readOnly
                onClick={(e) => e.currentTarget.nextElementSibling?.showPicker?.()}
                className="cursor-pointer rounded-xl border border-orange-500/20 bg-white/15 px-3 py-2 text-gray-100"
            />

            <input
                type="date"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="absolute h-0 w-0 opacity-0"
            />
        </div>
    );
}
