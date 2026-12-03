import { useEffect, useState } from 'react';
import apiClient from '../../../../utils/apiClient';

import {
    REQUIRED_STATUSES,
    normalizeStatus,
    getResponseData,
} from './statisticUtils.js';

export default function useMonthlyOrderStatistic() {
    const [tab, setTab] = useState('MONTH');
    const [year, setYear] = useState(new Date().getFullYear());

    const [statusList, setStatusList] = useState([]);
    const [statusId, setStatusId] = useState('');

    const [dataMonth, setDataMonth] = useState([]);
    const [dataService, setDataService] = useState([]);

    const [loadingStatus, setLoadingStatus] = useState(true);
    const [loading, setLoading] = useState(false);

    const years = Array.from(
        { length: 6 },
        (_, i) => new Date().getFullYear() - i
    );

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

                const requiredStatuses = statuses.filter((item) => {
                    const name = normalizeStatus(item.nameStatus);

                    return REQUIRED_STATUSES.includes(name);
                });

                setStatusList(requiredStatuses);

                // Mặc định chọn COMPLETED
                const defaultStatus =
                    requiredStatuses.find(
                        (item) =>
                            normalizeStatus(item.nameStatus) === 'COMPLETED'
                    ) || requiredStatuses[0];

                if (defaultStatus) {
                    setStatusId(defaultStatus.id_status);
                } else {
                    setStatusId('');

                    console.warn(
                        'Không tìm thấy trạng thái thống kê cần thiết:',
                        statuses
                    );
                }
            } catch (error) {
                if (controller.signal.aborted) return;

                console.error(
                    'Lỗi lấy danh sách trạng thái:',
                    error
                );

                setStatusList([]);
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
    // THỐNG KÊ ĐƠN HÀNG
    // ==========================================

    useEffect(() => {
        if (!statusId || loadingStatus) return;

        const controller = new AbortController();

        const fetchData = async () => {
            setLoading(true);

            try {
                const endpoint =
                    tab === 'MONTH'
                        ? '/admin/statistic/monthlyOrder/'
                        : '/admin/statistic/monthlyOrderOfService/';

                const res = await apiClient.get(endpoint, {
                    params: {
                        year,
                        id_status: statusId,
                    },
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                const data = getResponseData(res);

                if (tab === 'MONTH') {
                    setDataMonth(data);
                } else {
                    setDataService(data);
                }
            } catch (error) {
                if (controller.signal.aborted) return;

                console.error('Lỗi thống kê đơn hàng:', error);

                if (tab === 'MONTH') {
                    setDataMonth([]);
                } else {
                    setDataService([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => controller.abort();
    }, [tab, year, statusId, loadingStatus]);

    // ==========================================
    // DỮ LIỆU THEO TAB HIỆN TẠI
    // ==========================================

    const currentData =
        tab === 'MONTH' ? dataMonth : dataService;

    return {
        tab,
        setTab,

        year,
        setYear,
        years,

        statusList,
        statusId,
        setStatusId,

        loadingStatus,
        loading,

        currentData,
        dataMonth,
        dataService,
    };
}