import React, { useEffect, useState } from 'react';
import axios from 'axios';
import getCookie from '../../../../utils/getToken.js';
import { API_BASE_URL } from '../../../../utils/api.js';
export default function useRevenueChart() {
    const [mode, setMode] = useState('DAY');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');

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

    useEffect(() => {
        const timer = setTimeout(() => fetchData(), 300);
        return () => clearTimeout(timer);
    }, [mode, dateFrom, dateTo, month, year]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const token = getCookie('token');
            let res;

            if (mode === 'DAY') {
                res = await axios.get(`${API_BASE_URL}/admin/statistic/revenueOfDay/`, {
                    params: { dateFrom, dateTo },
                    headers: { Authorization: `Bearer ${token}` },
                });
            } else if (mode === 'MONTH') {
                res = await axios.get(`${API_BASE_URL}/admin/statistic/revenueOfMonth/`, {
                    params: { currentMonth: month },
                    headers: { Authorization: `Bearer ${token}` },
                });
            } else {
                res = await axios.get(`${API_BASE_URL}/admin/statistic/revenueOfYear/`, {
                    params: { currentYear: year },
                    headers: { Authorization: `Bearer ${token}` },
                });
            }

            setData([
                {
                    label:
                        mode === 'DAY'
                            ? `${dateFrom} → ${dateTo}`
                            : mode === 'MONTH'
                              ? `Tháng ${month}`
                              : `Năm ${year}`,
                    revenue: res.data.data,
                },
            ]);
        } catch (err) {
            console.error('Fetch error:', err);
        }
        setLoading(false);
    };
    return { mode, setMode, data, loading, dateFrom, setDateFrom, dateTo, setDateTo, month, setMonth, year, setYear };
}
