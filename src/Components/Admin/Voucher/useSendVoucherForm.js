import { useState, useEffect } from 'react';
import { allPromotions, err, request, base, API_BASE_URL, list } from './voucherUtils';
export default function useSendVoucherForm({ item, save }) {
    const [types, setTypes] = useState([]);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [form, setForm] = useState({
        sendVoucherType: '',
        serviceId: '',
        minValueInvoice: '',
        usageLimit: '',
        expiresAt: '',
        month: '',
    });
    useEffect(() => {
        const c = new AbortController();
        Promise.all([
            request.get(`${base}/type-send-voucher/`, { signal: c.signal }),
            request.get(`${API_BASE_URL}/service/all/`, { signal: c.signal }),
        ])
            .then(([a, b]) => {
                const t = list(a);
                if (!t.every((x) => typeof x === 'string')) throw new Error('Loại gửi không hợp lệ');
                setTypes(t);
                setServices(list(b));
            })
            .catch((e) => {
                if (!c.signal.aborted) setError(err(e));
            })
            .finally(() => {
                if (!c.signal.aborted) setLoading(false);
            });
        return () => c.abort();
    }, []);
    const isServiceCustomer = form.sendVoucherType.toUpperCase() === 'SERVICE_CUSTOMERS';
    const change = (k, v) =>
        setForm((f) => ({
            ...f,
            [k]: v,
            ...(k === 'sendVoucherType' && v.toUpperCase() !== 'SERVICE_CUSTOMERS'
                ? { serviceId: '', month: '', minValueInvoice: '' }
                : {}),
        }));
    const submit = (e) => {
        e.preventDefault();
        const payload = { voucherId: item.idVoucher, sendVoucherType: form.sendVoucherType };
        for (const k of ['expiresAt']) if (form[k]) payload[k] = form[k];
        for (const k of ['usageLimit']) if (form[k] !== '') payload[k] = Number(form[k]);
        if (isServiceCustomer) {
            if (form.serviceId) payload.serviceId = form.serviceId;
            if (form.month !== '') payload.month = Number(form.month);
            if (form.minValueInvoice !== '') payload.minValueInvoice = Number(form.minValueInvoice);
        }
        if (payload.expiresAt?.length === 16) payload.expiresAt += ':00';
        save(payload);
    };
 return { types, services, loading, error, form, isServiceCustomer, change, submit };
}
