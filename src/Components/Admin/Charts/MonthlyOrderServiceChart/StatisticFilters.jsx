import React from 'react';
export default function StatisticFilters({
    year,
    setYear,
    years,
    statusId,
    setStatusId,
    loadingStatus,
    statusList,
    tab,
    setTab,
}) {
    return (
        <div className="mb-5 flex flex-wrap items-center gap-3">
            {/* Chọn năm */}
            <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="rounded border border-white/10 bg-[#1a2a44] px-3 py-2"
            >
                {years.map((y) => (
                    <option key={y} value={y}>
                        {y}
                    </option>
                ))}
            </select>

            {/* Chọn trạng thái từ API */}
            <select
                value={statusId}
                onChange={(e) => setStatusId(e.target.value)}
                disabled={loadingStatus || statusList.length === 0}
                className="rounded border border-white/10 bg-[#1a2a44] px-3 py-2"
            >
                {loadingStatus ? (
                    <option value="">Đang tải trạng thái...</option>
                ) : statusList.length === 0 ? (
                    <option value="">Không có trạng thái</option>
                ) : (
                    statusList.map((item) => (
                        <option key={item.id_status} value={item.id_status}>
                            {item.nameStatus}
                        </option>
                    ))
                )}
            </select>

            {/* Chọn kiểu thống kê */}
            <div className="ml-auto flex gap-2">
                <button
                    className={`rounded px-4 py-2 ${tab === 'MONTH' ? 'bg-orange-500' : 'bg-[#1a2a44]'}`}
                    onClick={() => setTab('MONTH')}
                >
                    Theo tháng
                </button>

                <button
                    className={`rounded px-4 py-2 ${tab === 'SERVICE' ? 'bg-orange-500' : 'bg-[#1a2a44]'}`}
                    onClick={() => setTab('SERVICE')}
                >
                    Theo dịch vụ
                </button>
            </div>
        </div>
    );
}
