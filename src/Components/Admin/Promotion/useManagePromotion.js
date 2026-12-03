import { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '../../../Context/ToastContext';
import { Gift, CheckCircle2, Clock, PauseCircle, CalendarX, XCircle } from 'lucide-react';
import { URL, API, headers, errorText } from './promotionUtils';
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
    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError('');
        axios
            .get(URL, { params: { pageNo: page }, headers: headers(), signal: controller.signal, timeout: 15000 })
            .then((r) => {
                const result = r.data;
                setItems(Array.isArray(result.data) ? result.data : []);
                const pages = Number(result.total_page || 0);
                setTotal(pages);
                setCurrent(Number(result.current_page || page));
                if (page > Math.max(1, pages)) setPage(Math.max(1, pages));
            })
            .catch((e) => {
                if (!controller.signal.aborted) {
                    setError(errorText(e));
                    setItems([]);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [page, revision]);
    const open = (type, item) => {
        setModal({ type, item });
    };
    const close = () => {
        if (!busy) setModal(null);
    };
    const mutate = async (payload) => {
        if (busy) return;
        setBusy(true);

        try {
            const config = { headers: headers(), timeout: 15000 };
            if (modal.type === 'add') await axios.post(API.create, payload, config);
            else if (modal.type === 'edit') await axios.put(API.update, payload, config);
            else await axios.delete(API.remove(modal.item.idPromotion), config);
            showToast(
                {
                    add: 'Thêm khuyến mãi thành công!',
                    edit: 'Cập nhật khuyến mãi thành công!',
                    delete: 'Xóa khuyến mãi thành công!',
                }[modal.type],
                'success',
            );
            setModal(null);
            refresh((n) => n + 1);
        } catch (e) {
            showToast(errorText(e), 'error');
        } finally {
            setBusy(false);
        }
    };
    const keyword = search.trim().toLowerCase();
    const filtered = items.filter(
        (p) =>
            [p.name, p.description, p.idPromotion].some((v) =>
                String(v ?? '')
                    .toLowerCase()
                    .includes(keyword),
            ) &&
            (filter === 'ALL' || p.promotionStatus === filter),
    );
    const [options, setOptions] = useState([]);
    const [statusLoading, setStatusLoading] = useState(true);
    const [statusError, setStatusError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        setStatusLoading(true);
        setStatusError('');
        axios
            .get(API.status, { headers: headers(), signal: controller.signal, timeout: 15000 })
            .then(({ data }) => {
                const values = data?.data ?? data;
                if (!Array.isArray(values) || !values.every((v) => typeof v === 'string'))
                    throw new Error('Danh sách trạng thái không hợp lệ');
                setOptions([...new Set(values)]);
            })
            .catch((e) => {
                if (!controller.signal.aborted) {
                    setOptions([]);
                    setStatusError(errorText(e));
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setStatusLoading(false);
            });
        return () => controller.abort();
    }, [revision]);
    const stats = [
        {
            label: 'Tổng khuyến mãi',
            value: items.length,
            icon: Gift,
            color: 'bg-orange-50 text-orange-600',
        },
        {
            label: 'Đang áp dụng',
            value: items.filter((p) => p.promotionStatus === 'ACTIVE').length,
            icon: CheckCircle2,
            color: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: 'Sắp diễn ra',
            value: items.filter((p) => p.promotionStatus === 'DRAFT').length,
            icon: Clock,
            color: 'bg-blue-50 text-blue-600',
        },
        {
            label: 'Tạm dừng',
            value: items.filter((p) => p.promotionStatus === 'PAUSED').length,
            icon: PauseCircle,
            color: 'bg-yellow-50 text-yellow-600',
        },
        {
            label: 'Hết hạn',
            value: items.filter((p) => p.promotionStatus === 'EXPIRED').length,
            icon: CalendarX,
            color: 'bg-slate-100 text-slate-600',
        },
        {
            label: 'Đã hủy',
            value: items.filter((p) => p.promotionStatus === 'CANCELED').length,
            icon: XCircle,
            color: 'bg-rose-50 text-rose-600',
        },
    ];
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
