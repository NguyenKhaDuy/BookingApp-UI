import { useEffect, useState } from 'react';
import apiClient from '../../../../utils/apiClient';

import {
    REQUIRED_STATUSES,
    normalizeStatus,
    getResponseData,
} from './orderChartUtils.js';

export default function useOrderChart() {
    const [mode, setMode] = useState('DAY');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');

    const [statusList, setStatusList] = useState([]);
    const [statusId, setStatusId] = useState('');
    const [loadingStatus, setLoadingStatus] = useState(true);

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
        setYear(String(yyyy));
    }, []);

    // ==========================================
    // LẤY DANH SÁCH TRẠNG THÁI
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        const fetchStatuses = async () => {
            try {
                setLoadingStatus(true);

                const res = await apiClient.get('/status/', {
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                const statuses = getResponseData(res);

                const requiredStatuses = statuses.filter((item) =>
                    REQUIRED_STATUSES.includes(
                        normalizeStatus(item.nameStatus)
                    )
                );

                setStatusList(requiredStatuses);

                // Mặc định chọn trạng thái COMPLETED
                const defaultStatus =
                    requiredStatuses.find(
                        (item) =>
                            normalizeStatus(item.nameStatus) === 'COMPLETED'
                    ) || requiredStatuses[0];

                setStatusId(defaultStatus?.id_status ?? '');
            } catch (error) {
                if (controller.signal.aborted) return;

                console.error(
                    'Lỗi lấy danh sách trạng thái:',
                    error
                );

                setStatusList([]);
                setStatusId('');
            } finally {
                if (!controller.signal.aborted) {
                    setLoadingStatus(false);
                }
            }
        };

        fetchStatuses();

        return () => controller.abort();
    }, []);

    // ==========================================
    // LẤY DỮ LIỆU THỐNG KÊ ĐƠN HÀNG
    // ==========================================

    useEffect(() => {
        if (
            loadingStatus ||
            !statusId ||
            !dateFrom ||
            !dateTo ||
            !month ||
            !year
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

                // Thống kê theo ngày
                if (mode === 'DAY') {
                    endpoint = '/admin/statistic/orderOfDay/';

                    params = {
                        dateFrom,
                        dateTo,
                        id_status: statusId,
                    };

                    label = `${dateFrom} → ${dateTo}`;
                }

                // Thống kê theo tháng
                else if (mode === 'MONTH') {
                    endpoint = '/admin/statistic/orderOfMonth/';

                    params = {
                        currentMonth: month,
                        id_status: statusId,
                    };

                    label = `Tháng ${month}`;
                }

                // Thống kê theo năm
                else {
                    endpoint = '/admin/statistic/orderOfYear/';

                    params = {
                        currentYear: year,
                        id_status: statusId,
                    };

                    label = `Năm ${year}`;
                }

                const res = await apiClient.get(endpoint, {
                    params,
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                const total = res.data?.data ?? 0;

                setData([
                    {
                        label,
                        orders: Number(total) || 0,
                    },
                ]);
            } catch (error) {
                if (controller.signal.aborted) return;

                console.error(
                    'Lỗi thống kê đơn hàng:',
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
    }, [
        mode,
        dateFrom,
        dateTo,
        month,
        year,
        statusId,
        loadingStatus,
    ]);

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

        statusList,
        statusId,
        setStatusId,
        loadingStatus,
    };
}