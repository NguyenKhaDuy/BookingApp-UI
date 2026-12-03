import { useState, useEffect, useCallback } from 'react';
import apiClient from '../../../utils/apiClient';
import { STATUS, getStatus } from './customerUtils ';
async function request(path, signal) {
    const response = await apiClient.get(path, { signal });
    return response.data;
}
export default function useStaffCustomer() {
    const [customers, setCustomers] = useState([]);
    const statuses = Object.keys(STATUS);
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refresh, setRefresh] = useState(0);
    const [selected, setSelected] = useState(null);
    const [detail, setDetail] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [detailError, setDetailError] = useState('');
    const closeDetail = useCallback(() => setSelected(null), []);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError('');
        request(`/admin/customers/?pageNo=${currentPage}`, controller.signal)
            .then((json) => {
                if (controller.signal.aborted) return;
                const pages = Math.max(0, Number(json.total_page) || 0);
                setTotalPages(pages);
                if (currentPage > Math.max(1, pages)) {
                    setCurrentPage(Math.max(1, pages));
                    return;
                }
                setCustomers(Array.isArray(json.data) ? json.data : []);
            })
            .catch((e) => {
                if (!controller.signal.aborted) setError(e.response?.data?.message || e.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [currentPage, refresh]);

    useEffect(() => {
        if (!selected) return;
        const controller = new AbortController();
        setDetail(selected);
        setDetailError('');
        setLoadingDetail(true);
        request(`/admin/customer/id=${encodeURIComponent(selected.id_user)}`, controller.signal)
            .then((json) => {
                if (!controller.signal.aborted) setDetail({ ...selected, ...json.data });
            })
            .catch((e) => {
                if (!controller.signal.aborted) setDetailError(e.response?.data?.message || e.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoadingDetail(false);
            });
        return () => controller.abort();
    }, [selected]);

    const filtered = customers.filter((c) => {
        const q = query.trim().toLowerCase();
        return (
            [c.id_user, c.full_name, c.email, c.phone_number].some((v) =>
                String(v ?? '')
                    .toLowerCase()
                    .includes(q),
            ) &&
            (statusFilter === 'ALL' || getStatus(c) === statusFilter)
        );
    });
    const pages = [...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages])]
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);
    const pageButton =
        'rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-600 hover:bg-orange-50 disabled:opacity-40';
    return {
        customers,
        statuses,
        query,
        setQuery,
        statusFilter,
        setStatusFilter,
        currentPage,
        setCurrentPage,
        totalPages,
        loading,
        error,
        setRefresh,
        selected,
        setSelected,
        detail,
        setDetail,
        loadingDetail,
        setLoadingDetail,
        detailError,
        setDetailError,
        closeDetail,
        filtered,
        pages,
        pageButton,
    };
}
