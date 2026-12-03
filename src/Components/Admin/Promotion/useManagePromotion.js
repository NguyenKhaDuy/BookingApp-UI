import { useState, useEffect } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';
import {
    Gift,
    CheckCircle2,
    Clock,
    PauseCircle,
    CalendarX,
    XCircle,
} from 'lucide-react';
import { URL, API, errorText } from './promotionUtils';

export default function useManagePromotion() {
    const { showToast } = useToast();

    const [items, setItems] = useState([]);

    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [current, setCurrent] = useState(1);

    const [revision, refresh] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('ALL');

    const [modal, setModal] = useState(null);
    const [busy, setBusy] = useState(false);

    const [options, setOptions] = useState([]);
    const [statusLoading, setStatusLoading] = useState(true);
    const [statusError, setStatusError] = useState('');

    // ==========================================
    // LẤY DANH SÁCH KHUYẾN MÃI
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        const loadData = async () => {
            try {
                setLoading(true);
                setError('');

                const res = await apiClient.get(URL, {
                    params: {
                        pageNo: page,
                    },
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                const result = res.data;

                setItems(
                    Array.isArray(result?.data)
                        ? result.data
                        : []
                );

                const pages = Number(result?.total_page) || 0;

                setTotal(pages);
                setCurrent(
                    Number(result?.current_page) || page
                );

                if (page > Math.max(1, pages)) {
                    setPage(Math.max(1, pages));
                }
            } catch (error) {
                if (
                    controller.signal.aborted ||
                    error.code === 'ERR_CANCELED'
                ) {
                    return;
                }

                console.error('LOAD PROMOTION ERROR:', error);

                setError(errorText(error));
                setItems([]);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => controller.abort();
    }, [page, revision]);

    // ==========================================
    // LẤY DANH SÁCH TRẠNG THÁI KHUYẾN MÃI
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        const loadStatuses = async () => {
            try {
                setStatusLoading(true);
                setStatusError('');

                const res = await apiClient.get(API.status, {
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                const values = res.data?.data ?? res.data;

                if (
                    !Array.isArray(values) ||
                    !values.every(
                        (value) => typeof value === 'string'
                    )
                ) {
                    throw new Error(
                        'Danh sách trạng thái không hợp lệ'
                    );
                }

                setOptions([...new Set(values)]);
            } catch (error) {
                if (
                    controller.signal.aborted ||
                    error.code === 'ERR_CANCELED'
                ) {
                    return;
                }

                console.error('LOAD PROMOTION STATUS ERROR:', error);

                setOptions([]);
                setStatusError(errorText(error));
            } finally {
                if (!controller.signal.aborted) {
                    setStatusLoading(false);
                }
            }
        };

        loadStatuses();

        return () => controller.abort();
    }, [revision]);

    // ==========================================
    // MỞ MODAL
    // ==========================================

    const open = (type, item) => {
        setModal({
            type,
            item,
        });
    };

    // ==========================================
    // ĐÓNG MODAL
    // ==========================================

    const close = () => {
        if (!busy) {
            setModal(null);
        }
    };

    // ==========================================
    // THÊM / CẬP NHẬT / XÓA KHUYẾN MÃI
    // ==========================================

    const mutate = async (payload) => {
        if (busy || !modal) return;

        try {
            setBusy(true);

            switch (modal.type) {
                case 'add':
                    await apiClient.post(
                        API.create,
                        payload
                    );
                    break;

                case 'edit':
                    await apiClient.put(
                        API.update,
                        payload
                    );
                    break;

                case 'delete':
                    if (modal.item?.idPromotion == null) {
                        throw new Error(
                            'Không tìm thấy ID khuyến mãi!'
                        );
                    }

                    await apiClient.delete(
                        API.remove(modal.item.idPromotion)
                    );
                    break;

                default:
                    throw new Error(
                        'Thao tác không hợp lệ!'
                    );
            }

            const messages = {
                add: 'Thêm khuyến mãi thành công!',
                edit: 'Cập nhật khuyến mãi thành công!',
                delete: 'Xóa khuyến mãi thành công!',
            };

            showToast(
                messages[modal.type],
                'success'
            );

            setModal(null);

            // Tải lại danh sách khuyến mãi
            refresh((previous) => previous + 1);
        } catch (error) {
            console.error('PROMOTION MUTATION ERROR:', error);

            showToast(
                errorText(error),
                'error'
            );
        } finally {
            setBusy(false);
        }
    };

    // ==========================================
    // TÌM KIẾM VÀ LỌC KHUYẾN MÃI
    // ==========================================

    const keyword = search.trim().toLowerCase();

    const filtered = items.filter((promotion) => {
        const matchesSearch = [
            promotion.name,
            promotion.description,
            promotion.idPromotion,
        ].some((value) =>
            String(value ?? '')
                .toLowerCase()
                .includes(keyword)
        );

        const matchesStatus =
            filter === 'ALL' ||
            promotion.promotionStatus === filter;

        return matchesSearch && matchesStatus;
    });

    // ==========================================
    // THỐNG KÊ KHUYẾN MÃI
    // ==========================================

    const countByStatus = (status) =>
        items.filter(
            (item) => item.promotionStatus === status
        ).length;

    const stats = [
        {
            label: 'Tổng khuyến mãi',
            value: items.length,
            icon: Gift,
            color: 'bg-orange-50 text-orange-600',
        },
        {
            label: 'Đang áp dụng',
            value: countByStatus('ACTIVE'),
            icon: CheckCircle2,
            color: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: 'Sắp diễn ra',
            value: countByStatus('DRAFT'),
            icon: Clock,
            color: 'bg-blue-50 text-blue-600',
        },
        {
            label: 'Tạm dừng',
            value: countByStatus('PAUSED'),
            icon: PauseCircle,
            color: 'bg-yellow-50 text-yellow-600',
        },
        {
            label: 'Hết hạn',
            value: countByStatus('EXPIRED'),
            icon: CalendarX,
            color: 'bg-slate-100 text-slate-600',
        },
        {
            label: 'Đã hủy',
            value: countByStatus('CANCELED'),
            icon: XCircle,
            color: 'bg-rose-50 text-rose-600',
        },
    ];

    // ==========================================
    // RETURN
    // ==========================================

    return {
        items,

        page,
        setPage,
        total,
        current,

        refresh,

        loading,
        error,

        search,
        setSearch,

        filter,
        setFilter,

        modal,
        busy,

        open,
        close,
        mutate,

        filtered,

        options,
        statusLoading,
        statusError,

        stats,
    };
}