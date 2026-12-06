import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, TicketPercent } from 'lucide-react';
import useRevenueChart from './useRevenueChart.js';
import RevenueHeader from './RevenueHeader.jsx';
import RevenueModeSelector from './RevenueModeSelector.jsx';
import RevenueFilters from './RevenueFilters.jsx';
import RevenueBarChart from './RevenueBarChart.jsx';
const cards = [
    {
        key: 'totalRevenue',
        title: 'Tổng doanh thu thu vào',
        Icon: Wallet,
        color: 'text-orange-600',
        bg: 'bg-orange-50',
    },
    {
        key: 'totalVoucherCost',
        title: 'Tổng chi phí voucher',
        Icon: TicketPercent,
        color: 'text-sky-600',
        bg: 'bg-sky-50',
    },
];
export default function RevenueChart() {
    const state = useRevenueChart();
    return (
        <div className="w-full min-w-0 bg-slate-50 p-3 sm:p-6">
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mx-auto w-full min-w-0 max-w-7xl space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
            >
                <RevenueHeader {...state} />
                <RevenueModeSelector {...state} />
                <RevenueFilters {...state} />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {cards.map(({ key, title, Icon, color, bg }) => (
                        <div key={key} className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-medium text-slate-500">{title}</p>
                                <div className={`rounded-xl p-3 ${bg} ${color}`}>
                                    <Icon size={23} />
                                </div>
                            </div>
                            <p
                                className={`mt-3 break-words text-2xl font-bold tabular-nums ${color}`}
                                aria-live="polite"
                            >
                                {state.loading
                                    ? 'Đang tải...'
                                    : state.data.length && !state.error
                                      ? `${state.data[0][key].toLocaleString('vi-VN')} ₫`
                                      : '—'}
                            </p>
                            <p className="mt-2 text-xs text-slate-400">
                                {state.data[0]?.label || 'Theo thời gian đã chọn'}
                            </p>
                        </div>
                    ))}
                </div>
                <RevenueBarChart {...state} />
            </motion.div>
        </div>
    );
}
