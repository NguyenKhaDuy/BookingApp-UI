import React from 'react';
import { Eye, Pencil, Trash2, TicketPercent, Layers, CalendarDays } from 'lucide-react';
import { money } from './promotionUtils';
import Status from './PromotionStatus';

export default function PromotionRow({ item: p, onAction }) {
    const actions = [
        ['detail', Eye, 'Xem chi tiết', 'text-blue-600 hover:bg-blue-50'],
        ['edit', Pencil, 'Chỉnh sửa', 'text-orange-600 hover:bg-orange-50'],
        ['delete', Trash2, 'Xóa', 'text-red-600 hover:bg-red-50'],
    ];
    return (
        <tr className="transition hover:bg-slate-50/70">
            <td className="px-3 py-4">
                <div className="flex min-w-0 items-start gap-2">
                    <div className="shrink-0 rounded-lg bg-orange-50 p-2 text-orange-600">
                        <TicketPercent size={18} />
                    </div>
                    <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900" title={p.name}>
                            {p.name}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-400" title={p.description}>
                            {p.description || 'Không có mô tả'}
                        </p>
                        <p className="mt-1 flex flex-wrap items-center gap-1 text-xs text-slate-500">
                            <Layers size={12} />
                            {p.promotionServiceDTOS?.length || 0} dịch vụ · SL: {p.totalQuantity ?? '—'}
                        </p>
                    </div>
                </div>
            </td>
            <td className="break-words px-3 py-4">
                <strong className="text-lg font-bold text-orange-600">{p.discountValue ?? '—'}%</strong>
                <p className="text-xs text-slate-500">Tối đa: {money(p.maxDiscount)}</p>
                <p className="text-xs text-slate-500">Đơn từ: {money(p.minOrderValue)}</p>
            </td>
            <td className="break-words px-3 py-4 text-xs text-slate-600">
                <p className="flex items-center gap-1">
                    <CalendarDays size={13} className="shrink-0 text-slate-400" />
                    {p.startDate || '—'}
                </p>
                <p className="mt-1 pl-4 text-slate-500">{p.endDate || '—'}</p>
            </td>
            <td className="px-3 py-4">
                <Status value={p.promotionStatus} />
            </td>
            <td className="px-2 py-4">
                <div className="flex flex-wrap justify-center gap-1">
                    {actions.map(([type, Icon, label, color]) => (
                        <button
                            key={type}
                            title={label}
                            aria-label={label}
                            onClick={() => onAction(type, p)}
                            className={`rounded-lg border border-slate-200 p-1.5 transition ${color}`}
                        >
                            <Icon size={15} />
                        </button>
                    ))}
                </div>
            </td>
        </tr>
    );
}
