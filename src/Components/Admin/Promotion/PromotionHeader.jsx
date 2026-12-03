import React from 'react';
import { Gift, RefreshCw, Plus } from 'lucide-react';
import { button } from './promotionUtils';

export default function PromotionHeader({ loading, refresh, open }) {
    return (
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
                <div className="shrink-0 rounded-xl bg-orange-500 p-3 text-white shadow-sm">
                    <Gift size={23} />
                </div>
                <div className="min-w-0">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Quản lý khuyến mãi</h1>
                    <p className="mt-1 text-xs text-slate-500">Quản lý chương trình ưu đãi và dịch vụ áp dụng</p>
                </div>
            </div>
            <div className="flex flex-wrap gap-2">
                <button
                    disabled={loading}
                    onClick={() => refresh((n) => n + 1)}
                    className={`${button} bg-white text-slate-600`}
                    title="Làm mới"
                    aria-label="Làm mới"
                >
                    <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                </button>
                <button
                    onClick={() => open('add')}
                    className={`${button} border-orange-500 bg-orange-500 text-white shadow-sm`}
                >
                    <Plus size={17} /> Thêm khuyến mãi
                </button>
            </div>
        </header>
    );
}
