import { useEffect, useState } from 'react';
import axios from 'axios';
import getCookie from '../../../../utils/getToken.js';
import { API_BASE_URL } from '../../../../utils/api.js';
import { REQUIRED_STATUSES, normalizeStatus, getResponseData } from './statisticUtils.js';

export default function useMonthlyOrderStatistic() {
    const [tab, setTab] = useState('MONTH');
    const [year, setYear] = useState(new Date().getFullYear());

    const [statusList, setStatusList] = useState([]);
    const [statusId, setStatusId] = useState('');

    const [dataMonth, setDataMonth] = useState([]);
    const [dataService, setDataService] = useState([]);

    const [loadingStatus, setLoadingStatus] = useState(true);
    const [loading, setLoading] = useState(false);

    const years = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() - i);

    // Lấy trạng thái từ API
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
                    const name = normalizeStatus(item.nameStatus);

                    return REQUIRED_STATUSES.includes(name);
                });

                setStatusList(requiredStatuses);

                // Mặc định chọn COMPLETED
                const defaultStatus =
                    requiredStatuses.find((item) => normalizeStatus(item.nameStatus) === 'COMPLETED') ||
                    requiredStatuses[0];

                if (defaultStatus) {
                    setStatusId(defaultStatus.id_status);
                } else {
                    setStatusId('');
                    console.warn('Không tìm thấy trạng thái thống kê cần thiết:', statuses);
                }
            } catch (error) {
                console.error('Lỗi lấy danh sách trạng thái:', error);
                setStatusList([]);
            } finally {
                setLoadingStatus(false);
            }
        };

        fetchStatuses();
    }, []);

    // API thống kê theo tháng
    const fetchMonthly = async () => {
        try {
            const token = getCookie('token');

            const res = await axios.get(`${API_BASE_URL}/admin/statistic/monthlyOrder/`, {
                params: {
                    year,
                    id_status: statusId,
                },
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setDataMonth(getResponseData(res));
        } catch (error) {
            console.error('Lỗi thống kê đơn hàng theo tháng:', error);
            setDataMonth([]);
        }
    };

    // API thống kê theo dịch vụ
    const fetchService = async () => {
        try {
            const token = getCookie('token');

            const res = await axios.get(`${API_BASE_URL}/admin/statistic/monthlyOrderOfService/`, {
                params: {
                    year,
                    id_status: statusId,
                },
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setDataService(getResponseData(res));
        } catch (error) {
            console.error('Lỗi thống kê đơn hàng theo dịch vụ:', error);
            setDataService([]);
        }
    };

    // Gọi API thống kê khi thay đổi tab, năm hoặc trạng thái
    useEffect(() => {
        if (!statusId || loadingStatus) return;

        let cancelled = false;

        const fetchData = async () => {
            setLoading(true);

            try {
                if (tab === 'MONTH') {
                    await fetchMonthly();
                } else {
                    await fetchService();
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            cancelled = true;
        };
    }, [tab, year, statusId, loadingStatus]);

    const currentData = tab === 'MONTH' ? dataMonth : dataService;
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
