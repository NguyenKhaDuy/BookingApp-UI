import { useState, useEffect } from 'react';
import { allPromotions, err, request, base, API_BASE_URL, list } from './voucherUtils';
export default function useVoucherForm({ item, save, statusOptions, statusLoading, statusError }) {
    const [form, setForm] = useState({
        code: item?.code || '',
        maxUsage: item?.maxUsage ?? 1,
        usedCount: item?.usedCount ?? 0,
        promotionId: item?.idPromotion || '',
        status: item?.status || '',
    });
    const [promotions, setPromotions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [validation, setValidation] = useState('');
    useEffect(() => {
        const c = new AbortController();
        allPromotions(c.signal)
            .then(setPromotions)
            .catch((e) => {
                if (!c.signal.aborted) setError(err(e));
            })
            .finally(() => {
                if (!c.signal.aborted) setLoading(false);
            });
        return () => c.abort();
    }, []);
    const change = (k, v) => setForm((f) => ({ ...f, [k]: v }));
    const selected = promotions.find((p) => String(p.idPromotion) === String(form.promotionId));
    const submit = (e) => {
        e.preventDefault();
        setValidation('');
        if (
            statusLoading ||
            statusError ||
            !statusOptions.includes(form.status) ||
            !form.code.trim() ||
            !form.promotionId ||
            Number(form.usedCount) > Number(form.maxUsage)
        ) {
            setValidation('Kiểm tra mã, chương trình và số lượt sử dụng.');
            return;
        }
        save({
            ...form,
            code: form.code.trim(),
            maxUsage: Number(form.maxUsage),
            usedCount: Number(form.usedCount),
            ...(item ? { idVoucher: item.idVoucher } : {}),
        });
    };
 return { form, promotions, loading, error, validation, change, selected, submit };
}
