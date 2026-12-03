import React from 'react';
import useMonthlyOrderStatistic from './useMonthlyOrderStatistic.js';
import StatisticFilters from './StatisticFilters.jsx';
import StatisticChart from './StatisticChart.jsx';

export default function MonthlyOrderStatistic() {
    const state = useMonthlyOrderStatistic();
    return (
        <div className="w-full rounded-2xl border border-white/10 bg-[#0f1f36] p-6 text-white">
            <h2 className="mb-6 text-3xl font-bold text-orange-400">Thống kê số lượng đơn</h2>
            <StatisticFilters {...state} />
            <StatisticChart {...state} />
        </div>
    );
}
