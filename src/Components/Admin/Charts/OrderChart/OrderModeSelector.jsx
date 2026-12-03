import React from 'react';

export default function OrderModeSelector({ mode, setMode }) {
    return (
        <div className="mb-7 flex flex-wrap items-center gap-3">
            {['DAY', 'MONTH', 'YEAR'].map((m) => (
                <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                        mode === m
                            ? 'bg-orange-500 text-white'
                            : 'border border-gray-700 text-gray-200 hover:border-orange-400 hover:text-orange-400'
                    }`}
                >
                    {m === 'DAY' ? 'Theo ngày' : m === 'MONTH' ? 'Theo tháng' : 'Theo năm'}
                </button>
            ))}
        </div>
    );
}
