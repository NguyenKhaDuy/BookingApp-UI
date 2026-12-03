import { useEffect, useState } from 'react';
import axios from 'axios';
import getCookie from '../../../../utils/getToken.js';
import { API_BASE_URL } from '../../../../utils/api.js';
import { REQUIRED_STATUSES, normalizeStatus, getResponseData } from './orderChartUtils.js';
export default function useOrderChart() {
    const [mode, setMode] = useState('DAY');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');

    // Trạng thái lấy từ API
    const [statusList, setStatusList] = useState([]);
    const [statusId, setStatusId] = useState('');
    const [loadingStatus, setLoadingStatus] = useState(true);

    // Khởi tạo ngày hiện tại
    useEffect(() => {
        const today = new Date();

        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');

        setDateFrom(`${yyyy}-${mm}-${dd}`);
        setDateTo(`${yyyy}-${mm}-${dd}`);
        setMonth(mm);
        setYear(String(yyyy));
    }, []);

    // Lấy danh sách trạng thái từ backend
    useEffect(() => {
        const fetchStatuses = async () => {
            try {
                setLoadingStatus(true);

                const token = getCookie('token');

                const res = await axios.get(`${API_BASE_URL}/status/`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const statuses = getResponseData(res);

                const requiredStatuses = statuses.filter((item) => {
                    return REQUIRED_STATUSES.includes(normalizeStatus(item.nameStatus));
                });

                setStatusList(requiredStatuses);

                const defaultStatus =
                    requiredStatuses.find((item) => normalizeStatus(item.nameStatus) === 'COMPLETED') ||
                    requiredStatuses[0];

                setStatusId(defaultStatus?.id_status ?? '');
            } catch (error) {
                console.error('Lỗi lấy danh sách trạng thái:', error);
                setStatusList([]);
                setStatusId('');
            } finally {
                setLoadingStatus(false);
            }
        };

        fetchStatuses();
    }, []);

    // Lấy dữ liệu thống kê
    const fetchData = async () => {
        if (!statusId) return;

        setLoading(true);

        try {
            const token = getCookie('token');
            let res;

            if (mode === 'DAY') {
                res = await axios.get(`${API_BASE_URL}/admin/statistic/orderOfDay/`, {
                    params: {
                        dateFrom,
                        dateTo,
                        id_status: statusId,
                    },
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            } else if (mode === 'MONTH') {
                res = await axios.get(`${API_BASE_URL}/admin/statistic/orderOfMonth/`, {
                    params: {
                        currentMonth: month,
                        id_status: statusId,
                    },
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            } else {
                res = await axios.get(`${API_BASE_URL}/admin/statistic/orderOfYear/`, {
                    params: {
                        currentYear: year,
                        id_status: statusId,
                    },
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            }

            const total = res.data?.data ?? 0;

            setData([
                {
                    label:
                        mode === 'DAY'
                            ? `${dateFrom} → ${dateTo}`
                            : mode === 'MONTH'
                              ? `Tháng ${month}`
                              : `Năm ${year}`,
                    orders: Number(total) || 0,
                },
            ]);
        } catch (error) {
            console.error('Lỗi thống kê đơn hàng:', error);
            setData([]);
        } finally {
            setLoading(false);
        }
    };

    // Tự động gọi API khi thay đổi điều kiện
    useEffect(() => {
        if (loadingStatus || !statusId || !dateFrom || !dateTo || !month || !year) {
            return;
        }

        const timer = setTimeout(() => {
            fetchData();
        }, 300);

        return () => clearTimeout(timer);
    }, [mode, dateFrom, dateTo, month, year, statusId, loadingStatus]);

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
        statusList,
        statusId,
        setStatusId,
        loadingStatus,
    };
}
