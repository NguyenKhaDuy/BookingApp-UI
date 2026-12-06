import { useState, useEffect, useRef } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';
import { Gift, CheckCircle2, Clock, PauseCircle, CalendarX, XCircle } from 'lucide-react';
import { URL, API, errorText } from './promotionUtils';
export default function useManagePromotion() {
    const { showToast } = useToast();
    const lock = useRef(false);
    const [items, setItems] = useState([]),
        [page, setPage] = useState(1),
        [total, setTotal] = useState(0),
        [current, setCurrent] = useState(1),
        [revision, refresh] = useState(0),
        [loading, setLoading] = useState(true),
        [error, setError] = useState(''),
        [search, setSearch] = useState(''),
        [filter, setFilter] = useState('ALL'),
        [modal, setModal] = useState(null),
        [busy, setBusy] = useState(false),
        [options, setOptions] = useState([]),
        [statusLoading, setStatusLoading] = useState(true),
        [statusError, setStatusError] = useState('');
    useEffect(() => {
        const c = new AbortController();
        (async () => {
            setLoading(true);
            setError('');
            try {
                const { data: r } = await apiClient.get(URL, { params: { pageNo: page }, signal: c.signal });
                if (c.signal.aborted) return;
                const pages = Math.max(0, Number(r?.total_page) || 0);
                setItems(Array.isArray(r?.data) ? r.data : []);
                setTotal(pages);
                setCurrent(Number(r?.current_page) || page);
                if (page > Math.max(1, pages)) setPage(Math.max(1, pages));
            } catch (e) {
                if (!c.signal.aborted) {
                    setItems([]);
                    setError(errorText(e));
                }
            } finally {
                if (!c.signal.aborted) setLoading(false);
            }
        })();
        return () => c.abort();
    }, [page, revision]);
    useEffect(() => {
        const c = new AbortController();
        (async () => {
            setStatusLoading(true);
            setStatusError('');
            try {
                const r = await apiClient.get(API.status, { signal: c.signal });
                if (c.signal.aborted) return;
                const a = r.data?.data ?? r.data;
                if (!Array.isArray(a) || !a.every((v) => typeof v === 'string'))
                    throw Error('Danh sách trạng thái không hợp lệ');
                setOptions([...new Set(a)]);
            } catch (e) {
                if (!c.signal.aborted) {
                    setOptions([]);
                    setStatusError(errorText(e));
                }
            } finally {
                if (!c.signal.aborted) setStatusLoading(false);
            }
        })();
        return () => c.abort();
    }, [revision]);
    const open = (type, item) => setModal({ type, item });
    const close = () => {
        if (!lock.current) setModal(null);
    };
    const mutate = async (payload) => {
        if (lock.current || !modal) return;
        lock.current = true;
        setBusy(true);
        try {
            if (modal.type === 'add') await apiClient.post(API.create, payload);
            else if (modal.type === 'edit') await apiClient.put(API.update, payload);
            else if (modal.type === 'delete' && modal.item?.idPromotion != null)
                await apiClient.delete(API.remove(modal.item.idPromotion));
            else throw Error('Thao tác không hợp lệ');
            showToast(
                {
                    add: 'Thêm khuyến mãi thành công!',
                    edit: 'Cập nhật khuyến mãi thành công!',
                    delete: 'Xóa khuyến mãi thành công!',
                }[modal.type],
                'success',
            );
            setModal(null);
            if (modal.type === 'delete' && items.length === 1 && page > 1) setPage(page - 1);
            refresh((n) => n + 1);
        } catch (e) {
            showToast(errorText(e), 'error');
        } finally {
            lock.current = false;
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
    const stats = [
        ['Tổng trên trang', null, Gift, 'orange'],
        ['Đang áp dụng', 'ACTIVE', CheckCircle2, 'emerald'],
        ['Sắp diễn ra', 'DRAFT', Clock, 'blue'],
        ['Tạm dừng', 'PAUSED', PauseCircle, 'amber'],
        ['Hết hạn', 'EXPIRED', CalendarX, 'slate'],
        ['Đã hủy', 'CANCELED', XCircle, 'red'],
    ].map(([label, status, icon, color]) => ({
        label,
        icon,
        color,
        value:
            loading || error
                ? '—'
                : status
                  ? items.filter(
                        (p) =>
                            p.promotionStatus === status ||
                            (status === 'CANCELED' && p.promotionStatus === 'CANCELLED'),
                    ).length
                  : items.length,
    }));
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
