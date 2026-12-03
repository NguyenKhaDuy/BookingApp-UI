import { useState, useEffect } from 'react';
import apiClient from '../../../utils/apiClient';
import {
    API,
    errorText,
    dateInput,
    dateApi,
    fields,
} from './promotionUtils';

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
            .map((service) => service.id_service)
            .filter((id) => id != null && id !== '')
            .map(String),
    }));

    const [services, setServices] = useState([]);
    const [serviceError, setServiceError] = useState('');
    const [serviceLoading, setServiceLoading] = useState(true);
    const [serviceSearch, setServiceSearch] = useState('');
    const [validation, setValidation] = useState('');

    // ==========================================
    // LẤY DANH SÁCH DỊCH VỤ
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        const loadServices = async () => {
            try {
                setServiceLoading(true);
                setServiceError('');

                const res = await apiClient.get(API.services, {
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                const data = res.data?.data ?? res.data;

                if (!Array.isArray(data)) {
                    throw new Error(
                        'Dữ liệu dịch vụ không hợp lệ'
                    );
                }

                const serviceList = data
                    .map((service) => ({
                        id: service.id_service,
                        name: service.nameService,
                    }))
                    .filter((service) => service.id != null)
                    .map((service) => ({
                        ...service,
                        id: String(service.id),
                    }));

                setServices(serviceList);
            } catch (error) {
                if (
                    controller.signal.aborted ||
                    error.code === 'ERR_CANCELED'
                ) {
                    return;
                }

                console.error('LOAD SERVICES ERROR:', error);

                setServices([]);
                setServiceError(errorText(error));
            } finally {
                if (!controller.signal.aborted) {
                    setServiceLoading(false);
                }
            }
        };

        loadServices();

        return () => controller.abort();
    }, []);

    // ==========================================
    // CẬP NHẬT GIÁ TRỊ FORM
    // ==========================================

    const change = (key, value) => {
        setForm((previous) => ({
            ...previous,
            [key]: value,
        }));
    };

    // ==========================================
    // KIỂM TRA VÀ GỬI DỮ LIỆU
    // ==========================================

    const submit = (event) => {
        event.preventDefault();

        setValidation('');

        // Kiểm tra thông tin cơ bản
        if (
            !form.name.trim() ||
            !options.includes(form.promotionStatus) ||
            !form.startDate ||
            !form.endDate ||
            form.endDate < form.startDate
        ) {
            setValidation(
                'Vui lòng kiểm tra tên, trạng thái và thời gian áp dụng.'
            );
            return;
        }

        // Kiểm tra dịch vụ áp dụng
        if (!form.serviceIds.length) {
            setValidation(
                'Vui lòng chọn ít nhất một dịch vụ.'
            );
            return;
        }

        // Kiểm tra các trường dữ liệu số
        for (const [key, label, min, max] of fields) {
            const rawValue = form[key];
            const value = Number(rawValue);

            if (
                rawValue == null ||
                String(rawValue).trim() === '' ||
                !Number.isFinite(value) ||
                (min != null && value < min) ||
                (max != null && value > max)
            ) {
                setValidation(`${label} không hợp lệ.`);
                return;
            }
        }

        // Tạo payload gửi Backend
        const payload = {
            ...form,
            name: form.name.trim(),
            startDate: dateApi(form.startDate),
            endDate: dateApi(form.endDate),
        };

        // Chuyển các trường số sang Number
        fields.forEach(([key]) => {
            payload[key] = Number(form[key]);
        });

        // Chuyển serviceIds thành idServices theo DTO
        delete payload.serviceIds;

        payload.idServices = form.serviceIds;

        // Bổ sung ID khi cập nhật khuyến mãi
        if (item) {
            payload.idPromotion = item.idPromotion;
        }

        onSave(payload);
    };

    // ==========================================
    // RETURN
    // ==========================================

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