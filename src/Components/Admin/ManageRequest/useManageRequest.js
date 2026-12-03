import { useEffect, useState } from 'react';
import apiClient from '../../../utils/apiClient';

export default function useManageRequest() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const [open, setOpen] = useState(false);
    const [detail, setDetail] = useState(null);

    // ==========================================
    // LẤY DANH SÁCH YÊU CẦU SỬA CHỮA
    // ==========================================

    const loadData = async (pageIndex, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/admin/request/', {
                params: {
                    pageNo: pageIndex + 1,
                },
                signal,
            });

            if (signal?.aborted) return;

            const json = res.data;

            setRequests(
                Array.isArray(json?.data) ? json.data : []
            );

            setTotalPages(Number(json?.total_page) || 0);
        } catch (error) {
            if (signal?.aborted || error.code === 'ERR_CANCELED') {
                return;
            }

            console.error(
                'Lỗi tải danh sách yêu cầu:',
                error.response?.data?.message || error.message
            );

            setRequests([]);
            setTotalPages(0);
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    };

    // ==========================================
    // TẢI DỮ LIỆU KHI THAY ĐỔI TRANG
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        loadData(page, controller.signal);

        return () => controller.abort();
    }, [page]);

    // ==========================================
    // TÌM KIẾM VÀ LỌC YÊU CẦU
    // ==========================================

    const keyword = search.trim().toLowerCase();

    const filteredRequests = requests.filter((request) => {
        const matchesSearch =
            !keyword ||
            (request.customer?.full_name || '')
                .toLowerCase()
                .includes(keyword) ||
            String(request.id_request ?? '')
                .toLowerCase()
                .includes(keyword);

        const matchesStatus =
            !statusFilter.trim() ||
            request.status_code === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // ==========================================
    // RETURN
    // ==========================================

    return {
        requests,
        loading,

        preview,
        setPreview,

        page,
        setPage,
        totalPages,

        search,
        setSearch,

        statusFilter,
        setStatusFilter,

        open,
        setOpen,

        detail,
        setDetail,

        filteredRequests,
    };
}