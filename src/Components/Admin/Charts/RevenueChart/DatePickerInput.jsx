import React from 'react';

export default function DatePickerInput({ value, onChange }) {
    return (
        <div className="relative">
            <input
                type="text"
                value={value ? value.split('-').reverse().join('/') : ''}
                readOnly
                placeholder="DD/MM/YYYY"
                onClick={(e) => {
                    const dateInput = e.currentTarget.nextElementSibling;
                    dateInput?.showPicker?.();
                }}
                className="cursor-pointer rounded-xl border border-orange-500/20 bg-white/15 px-3 py-2 text-gray-100 focus:border-orange-500"
            />

            <input
                type="date"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 cursor-pointer opacity-0"
            />
        </div>
    );
}
