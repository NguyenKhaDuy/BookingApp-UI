import { useState, useEffect } from 'react';
import { useToast } from '../../../Context/ToastContext';
import { request, base, list, err, statuses } from './voucherUtils';
export default function useManageVoucher() {
    const { showToast } = useToast();
    const [items, setItems] = useState([]),
        [page, setPage] = useState(1),
        [pages, setPages] = useState(0),
        [revision, refresh] = useState(0),
        [loading, setLoading] = useState(true),
        [error, setError] = useState(''),
        [search, setSearch] = useState(''),
        [filter, setFilter] = useState('ALL'),
        [modal, setModal] = useState(null),
        [busy, setBusy] = useState(false);
    useEffect(() => {
        const c = new AbortController();
        setLoading(true);
        setError('');
        request
            .get(`${base}/voucher`, { params: { pageNo: page }, signal: c.signal })
            .then((r) => {
                setItems(list(r));
                const n = Number(r.data.total_page || 0);
                setPages(n);
                if (page > Math.max(1, n)) setPage(Math.max(1, n));
            })
            .catch((e) => {
                if (!c.signal.aborted) {
                    setError(err(e));
                    setItems([]);
                }
            })
            .finally(() => {
                if (!c.signal.aborted) setLoading(false);
            });
        return () => c.abort();
    }, [page, revision]);
    const [statusOptions, setStatusOptions] = useState([]);
    const [statusLoading, setStatusLoading] = useState(true);
    const [statusError, setStatusError] = useState('');
    useEffect(() => {
        const c = new AbortController();
        setStatusLoading(true);
        setStatusError('');
        request
            .get(`${base}/status/voucher`, { signal: c.signal })
            .then((r) => {
                const values = list(r);
                if (!values.length || !values.every((v) => typeof v === 'string'))
                    throw new Error('Danh sách trạng thái voucher không hợp lệ');
                if (!c.signal.aborted) {
                    setStatusOptions([...new Set(values)]);
                    setFilter((f) => (f === 'ALL' || values.includes(f) ? f : 'ALL'));
                }
            })
            .catch((e) => {
                if (!c.signal.aborted) {
                    setStatusOptions([]);
                    setFilter('ALL');
                    setStatusError(err(e));
                }
            })
            .finally(() => {
                if (!c.signal.aborted) setStatusLoading(false);
            });
        return () => c.abort();
    }, [revision]);
    const open = (type, item) => {
        setModal({ type, item });
    };
    const close = () => {
        if (!busy) setModal(null);
    };
    const save = async (payload) => {
        if (busy) return;
        setBusy(true);
        try {
            if (modal.type === 'add') await request.post(`${base}/voucher`, payload);
            else if (modal.type === 'edit') await request.put(`${base}/voucher`, payload);
            else if (modal.type === 'send') await request.post(`${base}/send/voucher`, payload);
            else await request.delete(`${base}/voucher/id=${encodeURIComponent(modal.item.idVoucher)}`);
            showToast(
                {
                    add: 'Tạo voucher thành công',
                    edit: 'Cập nhật thành công',
                    send: 'Gửi voucher thành công',
                    delete: 'Xóa voucher thành công',
                }[modal.type],
                'success',
            );
            setModal(null);
            refresh((n) => n + 1);
        } catch (e) {
            showToast(err(e), 'error');
        } finally {
            setBusy(false);
        }
    };
    const filtered = items.filter(
        (v) =>
            (filter === 'ALL' || v.status === filter) &&
            [v.code, v.name, v.idVoucher].some((s) =>
                String(s ?? '')
                    .toLowerCase()
                    .includes(search.trim().toLowerCase()),
            ),
    );
    const stats = [
        ['Voucher trên trang', items.length, 'slate'],
        ...statusOptions.map((k) => [
            statuses[k]?.[0] || k,
            items.filter((v) => v.status === k).length,
            statuses[k]?.[1] || 'slate',
        ]),
    ];
 return { items, page, setPage, pages, revision, refresh, loading, error, search, setSearch, filter, setFilter, modal, busy, statusOptions, statusLoading, statusError, open, close, save, filtered, stats };
}
