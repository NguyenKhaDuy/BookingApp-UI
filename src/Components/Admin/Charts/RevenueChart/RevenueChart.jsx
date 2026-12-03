import React from 'react';
import { motion } from 'framer-motion';
import useRevenueChart from './useRevenueChart.js';
import RevenueHeader from './RevenueHeader.jsx';
import RevenueModeSelector from './RevenueModeSelector.jsx';
import RevenueFilters from './RevenueFilters.jsx';
import RevenueBarChart from './RevenueBarChart.jsx';
export default function RevenueChart() {
    const state = useRevenueChart();
    return (
        <div className="flex h-full w-full justify-center p-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-5xl rounded-3xl border border-orange-400/30 bg-[#0f1f36] p-8 shadow-lg"
            >
                <RevenueHeader />
                <RevenueModeSelector {...state} />
                <RevenueFilters {...state} />
                <RevenueBarChart {...state} />
            </motion.div>
        </div>
    );
}
