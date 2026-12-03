import React from 'react';
import { motion } from 'framer-motion';
import DatePickerInput from './DatePickerInput.jsx';
import StatusSelector from './StatusSelector.jsx';
export default function OrderFilters({
    mode,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    month,
    setMonth,
    year,
    setYear,
    statusId,
    setStatusId,
    loadingStatus,
    statusList,
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 flex flex-wrap items-center gap-4"
        >
            {mode === 'DAY' && (
                <>
                    <DatePickerInput value={dateFrom} onChange={setDateFrom} />
                    <DatePickerInput value={dateTo} onChange={setDateTo} />
                </>
            )}

            {mode === 'MONTH' && (
                <input
                    type="number"
                    min="1"
                    max="12"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="rounded-xl border border-orange-500/20 bg-white/15 px-3 py-2 text-gray-100"
                />
            )}

            {mode === 'YEAR' && (
                <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="rounded-xl border border-orange-500/20 bg-white/15 px-3 py-2 text-gray-100"
                />
            )}

            <StatusSelector {...{ statusId, setStatusId, loadingStatus, statusList }} />
        </motion.div>
    );
}
