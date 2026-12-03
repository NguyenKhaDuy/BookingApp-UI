import React from "react";
import { Eye, Pencil, Send, Trash2 } from 'lucide-react';
import Status from './VoucherStatus';
import { money } from './voucherUtils';
export default function VoucherRow({ v, open }) {
 return (
<tr key={v.idVoucher} className="hover:bg-slate-50">
    <td className="p-4">
        <p className="font-bold text-orange-600">{v.code}</p>
        <p className="text-xs text-slate-500">{v.name}</p>
    </td>
    <td className="p-4">
        <strong className="text-lg">{v.discountValue ?? '—'}%</strong>
        <p className="text-xs text-slate-500">Tối đa {money(v.maxDiscount)}</p>
    </td>
    <td className="p-4">
        <p>
            {v.usedCount ?? 0}/{v.maxUsage ?? 0}
        </p>
        <div className="mt-2 h-1.5 w-24 rounded-full bg-slate-100">
            <div
                className="h-full rounded-full bg-orange-500"
                style={{
                    width: `${Math.min(100, Math.max(0, v.maxUsage ? (100 * (v.usedCount || 0)) / v.maxUsage : 0))}%`,
                }}
            />
        </div>
    </td>
    <td className="p-4 text-xs">
        {v.startDate}
        <br />
        {v.endDate}
    </td>
    <td className="p-4">
        <Status value={v.status} />
    </td>
    <td className="p-4">
        <div className="flex gap-1">
            {[
                ['detail', Eye, 'Xem chi tiết', 'text-slate-600'],
                ['edit', Pencil, 'Chỉnh sửa', 'text-blue-600'],
                ['send', Send, 'Gửi voucher', 'text-orange-600'],
                ['delete', Trash2, 'Xóa', 'text-red-600'],
            ].map(([t, Icon, label, c]) => (
                <button
                    key={t}
                    title={label}
                    aria-label={label}
                    onClick={() => open(t, v)}
                    className={`rounded-lg border border-slate-200 p-2 hover:bg-slate-100 ${c}`}
                >
                    <Icon size={16} />
                </button>
            ))}
        </div>
    </td>
</tr>
 );
}
