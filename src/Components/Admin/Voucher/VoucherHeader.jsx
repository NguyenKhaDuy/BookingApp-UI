import React from "react";
import { TicketPercent, RefreshCw, Plus } from 'lucide-react';
import { btn, primary } from './voucherUtils';
export default function VoucherHeader({ loading, refresh, open }) {
 return (
<header className="mb-6 flex flex-wrap items-center justify-between gap-4">
    <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-orange-600 p-3 text-white">
            <TicketPercent size={28} />
        </div>
        <div>
            <h1 className="text-2xl font-bold tracking-tight">Quản lý voucher</h1>
            <p className="text-sm text-slate-500">Quản lý mã giảm giá và phân phối ưu đãi KingTech</p>
        </div>
    </div>
    <div className="flex gap-2">
        <button
            className={btn}
            disabled={loading}
            onClick={() => refresh((n) => n + 1)}
            aria-label="Làm mới"
        >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
        </button>
        <button className={primary} onClick={() => open('add')}>
            <Plus size={18} />
            Tạo voucher
        </button>
    </div>
</header>
 );
}
