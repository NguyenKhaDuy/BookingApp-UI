import React from 'react';
import { motion } from 'framer-motion';
import useOrderChart from './useOrderChart.js';
import OrderChartHeader from './OrderChartHeader.jsx';
import OrderModeSelector from './OrderModeSelector.jsx';
import OrderFilters from './OrderFilters.jsx';
import OrderBarChart from './OrderBarChart.jsx';
export default function OrderChart() {
    const state = useOrderChart();
    return (
        <div className="flex h-full w-full justify-center p-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-5xl rounded-3xl border border-orange-400/30 bg-[#0f1f36] p-8 shadow-lg"
            >
                <OrderChartHeader />
                <OrderModeSelector {...state} />
                <OrderFilters {...state} />
                <OrderBarChart {...state} />
            </motion.div>
        </div>
    );
}
