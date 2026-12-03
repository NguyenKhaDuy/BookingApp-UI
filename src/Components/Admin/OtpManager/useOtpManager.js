import { useEffect, useState } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext.jsx';

export default function useOtpManager() {
    const { showToast } = useToast();

    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [selectedKeys, setSelectedKeys] = useState([]);
    const [confirmDelete, setConfirmDelete] = useState(false);

    // ==========================================
    // DANH SÁCH OTP ĐƯỢC CHỌN
    // ==========================================

    const selectedRows = list.filter((item) =>
        selectedKeys.includes(item.rowKey)
    );

    const selectedIds = selectedRows.map(
        (item) => item.otpId
    );

    const canDelete =
        selectedIds.length > 0 &&
        selectedRows.every((item) => item.canDelete);

    // ==========================================
    // KIỂM TRA ID OTP HỢP LỆ
    // ==========================================

    const validId = (id) =>
        (typeof id === 'string' && id.trim() !== '') ||
        (typeof id === 'number' && Number.isSafeInteger(id));

    // ==========================================
    // LẤY DANH SÁCH OTP
    // ==========================================

    const fetchRealOtp = async (pageIndex = 0, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get(
                '/admin/otp-verification/',
                {
                    params: {
                        pageNo: pageIndex + 1,
                    },
                    signal,
                }
            );

            if (signal?.aborted) return;

            const json = res.data;

            const rows = (
                Array.isArray(json?.data) ? json.data : []
            ).map((item, index) => ({
                ...item,
                rowKey: `${pageIndex}:${index}`,
                otpId: item.id_otp,
            }));

            // Kiểm tra ID bị trùng lặp
            const counts = new Map();

            rows.forEach(({ otpId }) => {
                if (validId(otpId)) {
                    const key = String(otpId);

                    counts.set(
                        key,
                        (counts.get(key) || 0) + 1
                    );
                }
            });

            setList(
                rows.map((item) => ({
                    ...item,
                    canDelete:
                        validId(item.otpId) &&
                        counts.get(String(item.otpId)) === 1,
                }))
            );

            setTotalPages(
                Number(json?.total_page) || 0
            );

            setSelectedKeys([]);
        } catch (error) {
            if (
                signal?.aborted ||
                error.code === 'ERR_CANCELED'
            ) {
                return;
            }

            console.error('FETCH OTP ERROR:', error);

            setList([]);
            setSelectedKeys([]);
            setTotalPages(0);

            showToast(
                error.response?.data?.message ||
                    'Lỗi tải dữ liệu OTP',
                'error'
            );
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    };

    // ==========================================
    // TẢI DỮ LIỆU KHI CHUYỂN TRANG
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        setSelectedKeys([]);

        fetchRealOtp(page, controller.signal);

        return () => controller.abort();
    }, [page]);

    // ==========================================
    // CHỌN TỪNG OTP
    // ==========================================

    const toggleSelectOne = (key) => {
        if (loading) return;

        setSelectedKeys((previous) =>
            previous.includes(key)
                ? previous.filter((item) => item !== key)
                : [...previous, key]
        );
    };

    // ==========================================
    // CHỌN TẤT CẢ OTP
    // ==========================================

    const toggleSelectAll = () => {
        if (loading || !list.length) return;

        const keys = list.map((item) => item.rowKey);

        setSelectedKeys((previous) =>
            keys.every((key) => previous.includes(key))
                ? []
                : keys
        );
    };

    // ==========================================
    // BỎ CHỌN TẤT CẢ
    // ==========================================

    const clearSelection = () => {
        setSelectedKeys([]);
    };

    // ==========================================
    // XÓA OTP ĐƯỢC CHỌN
    // ==========================================

    const confirmDeleteAction = async () => {
        if (loading || !canDelete) return;

        try {
            setLoading(true);

            await apiClient.delete(
                '/admin/otp-verification/',
                {
                    data: {
                        id: selectedIds,
                    },
                }
            );

            setConfirmDelete(false);
            setSelectedKeys([]);

            showToast('Xóa thành công', 'success');

            // Quay về trang trước nếu xóa hết OTP
            // trên trang hiện tại
            const nextPage =
                selectedIds.length === list.length && page > 0
                    ? page - 1
                    : page;

            if (nextPage !== page) {
                setPage(nextPage);
            } else {
                await fetchRealOtp(page);
            }
        } catch (error) {
            console.error('DELETE OTP ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Xóa không thành công',
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // RETURN
    // ==========================================

    return {
        list,
        loading,

        page,
        setPage,
        totalPages,

        selectedIds,
        selectedKeys,
        canDelete,

        clearSelection,

        confirmDelete,
        setConfirmDelete,

        toggleSelectOne,
        toggleSelectAll,

        confirmDeleteAction,
    };
}