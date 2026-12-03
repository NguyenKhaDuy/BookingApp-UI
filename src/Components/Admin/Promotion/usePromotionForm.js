import { useState, useEffect } from 'react';
import axios from 'axios';
import { API, headers, errorText, dateInput, dateApi, fields } from './promotionUtils';

export default function usePromotionForm({ item, onSave, options }) {
    const [form, setForm] = useState(() => ({
        name: item?.name || '',
        description: item?.description || '',
        discountValue: item?.discountValue ?? '',
        maxDiscount: item?.maxDiscount ?? '',
        minOrderValue: item?.minOrderValue ?? '',
        totalQuantity: item?.totalQuantity ?? '',
        startDate: dateInput(item?.startDate),
        endDate: dateInput(item?.endDate),
        promotionStatus: item?.promotionStatus || '',
        serviceIds: (item?.promotionServiceDTOS || [])
            .map((s) => s.id_service)
            .filter(Boolean)
            .map(String),
    }));
    const [services, setServices] = useState([]);
    const [serviceError, setServiceError] = useState('');
    const [serviceLoading, setServiceLoading] = useState(true);
    const [serviceSearch, setServiceSearch] = useState('');
    const [validation, setValidation] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        axios
            .get(API.services, { headers: headers(), signal: controller.signal, timeout: 15000 })
            .then((r) => {
                const data = r.data?.data ?? r.data;
                if (!Array.isArray(data)) throw new Error('Dữ liệu dịch vụ không hợp lệ');
                setServices(
                    data
                        .map((s) => ({
                            id: s.id_service,
                            name: s.nameService,
                        }))
                        .filter((s) => s.id != null)
                        .map((s) => ({ ...s, id: String(s.id) })),
                );
            })
            .catch((e) => {
                if (!controller.signal.aborted) setServiceError(errorText(e));
            })
            .finally(() => {
                if (!controller.signal.aborted) setServiceLoading(false);
            });
        return () => controller.abort();
    }, []);
    const change = (key, value) => setForm((f) => ({ ...f, [key]: value }));
    const submit = (e) => {
        e.preventDefault();
        setValidation('');
        if (!form.name.trim() || !options.includes(form.promotionStatus) || form.endDate < form.startDate) {
            setValidation('Vui lòng kiểm tra tên, trạng thái và thời gian áp dụng.');
            return;
        }
        if (!form.serviceIds.length) {
            setValidation('Vui lòng chọn ít nhất một dịch vụ.');
            return;
        }
        const payload = {
            ...form,
            name: form.name.trim(),
            startDate: dateApi(form.startDate),
            endDate: dateApi(form.endDate),
        };
        fields.forEach(([key]) => {
            payload[key] = Number(form[key]);
        });
        delete payload.serviceIds;
        if (item) payload.idPromotion = item.idPromotion;
        payload.idServices = form.serviceIds;
        onSave(payload);
    };
    return {
        form,
        setForm,
        services,
        serviceError,
        serviceLoading,
        serviceSearch,
        setServiceSearch,
        validation,
        change,
        submit,
    };
}
