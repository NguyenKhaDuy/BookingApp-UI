import { useEffect, useState } from 'react';
import apiClient from '../../../../utils/apiClient';

export default function useRevenueChart() {
    const [mode, setMode] = useState('DAY');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');

    // ==========================================
    // KHỞI TẠO NGÀY HIỆN TẠI
    // ==========================================

    useEffect(() => {
        const today = new Date();

        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');

        setDateFrom(`${yyyy}-${mm}-${dd}`);
        setDateTo(`${yyyy}-${mm}-${dd}`);
        setMonth(mm);
        setYear(yyyy);
    }, []);

    // ==========================================
    // LẤY DỮ LIỆU THỐNG KÊ DOANH THU
    // ==========================================

    useEffect(() => {
        if (
            (mode === 'DAY' && (!dateFrom || !dateTo)) ||
            (mode === 'MONTH' && !month) ||
            (mode === 'YEAR' && !year)
        ) {
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        const fetchData = async () => {
            setLoading(true);

            try {
                let endpoint;
                let params;
                let label;

                // Thống kê doanh thu theo ngày
                if (mode === 'DAY') {
                    endpoint = '/admin/statistic/revenueOfDay/';

                    params = {
                        dateFrom,
                        dateTo,
                    };

                    label = `${dateFrom} → ${dateTo}`;
                }

                // Thống kê doanh thu theo tháng
                else if (mode === 'MONTH') {
                    endpoint = '/admin/statistic/revenueOfMonth/';

                    params = {
                        currentMonth: month,
                    };

                    label = `Tháng ${month}`;
                }

                // Thống kê doanh thu theo năm
                else {
                    endpoint = '/admin/statistic/revenueOfYear/';

                    params = {
                        currentYear: year,
                    };

                    label = `Năm ${year}`;
                }

                const res = await apiClient.get(endpoint, {
                    params,
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                setData([
                    {
                        label,
                        revenue: res.data?.data ?? 0,
                    },
                ]);
            } catch (error) {
                if (controller.signal.aborted) return;

                console.error(
                    'Lỗi thống kê doanh thu:',
                    error
                );

                setData([]);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        // Debounce 300ms
        const timer = setTimeout(() => {
            fetchData();
        }, 300);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [mode, dateFrom, dateTo, month, year]);

    // ==========================================
    // RETURN
    // ==========================================

    return {
        mode,
        setMode,

        data,
        loading,

        dateFrom,
        setDateFrom,

        dateTo,
        setDateTo,

        month,
        setMonth,

        year,
        setYear,
    };
}