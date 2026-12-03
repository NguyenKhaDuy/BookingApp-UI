import React from 'react';
import MonthlyChart from './MonthlyChart.jsx';
import ServiceChart from './ServiceChart.jsx';
export default function StatisticChart({ loadingStatus, loading, statusId, currentData, tab, dataMonth, dataService }) {
    return (
        <div className="h-[400px] w-full">
            {loadingStatus || loading ? (
                <div className="flex h-full items-center justify-center text-orange-400">Đang tải dữ liệu...</div>
            ) : !statusId || currentData.length === 0 ? (
                <div className="flex h-full items-center justify-center text-gray-400">Không có dữ liệu</div>
            ) : tab === 'MONTH' ? (
                <MonthlyChart dataMonth={dataMonth} />
            ) : (
                <ServiceChart dataService={dataService} />
            )}
        </div>
    );
}
