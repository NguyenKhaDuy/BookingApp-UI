import { useEffect, useState } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

export default function usePaymentMethodManager() {
    const { showToast } = useToast();

    const [methods, setMethods] = useState([]);
    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [iconFile, setIconFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    // ==========================================
    // LẤY DANH SÁCH PHƯƠNG THỨC THANH TOÁN
    // ==========================================

    const loadData = async (pageIndex = 0, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get(
                '/admin/paymentmethod/',
                {
                    params: {
                        pageNo: pageIndex + 1,
                    },
                    signal,
                }
            );

            if (signal?.aborted) return;

            const json = res.data;

            setMethods(
                Array.isArray(json?.data) ? json.data : []
            );

            setTotalPages(
                Number(json?.total_page) || 0
            );

            setPage(pageIndex);
        } catch (error) {
            if (
                signal?.aborted ||
                error.code === 'ERR_CANCELED'
            ) {
                return;
            }

            console.error('LOAD PAYMENT METHOD ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Không thể tải dữ liệu phương thức thanh toán!',
                'error'
            );
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    };

    // ==========================================
    // KHỞI TẠO DỮ LIỆU
    // ==========================================

    useEffect(() => {
        const controller = new AbortController();

        loadData(0, controller.signal);

        return () => controller.abort();
    }, []);

    // ==========================================
    // MỞ MODAL THÊM MỚI
    // ==========================================

    const openAdd = () => {
        setEditData(null);
        setName('');
        setCode('');
        setIconFile(null);
        setPreview(null);
        setModalOpen(true);
    };

    // ==========================================
    // MỞ MODAL CẬP NHẬT
    // ==========================================

    const openEdit = (item) => {
        setEditData(item);

        setName(item.name_method || '');
        setCode(item.code || '');

        setPreview(
            item.iconBase64
                ? `data:image/png;base64,${item.iconBase64}`
                : null
        );

        setIconFile(null);
        setModalOpen(true);
    };

    // ==========================================
    // CHỌN VÀ XEM TRƯỚC HÌNH ẢNH
    // ==========================================

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        setIconFile(file);

        const reader = new FileReader();

        reader.onloadend = () => {
            setPreview(reader.result);
        };

        reader.readAsDataURL(file);
    };

    // ==========================================
    // THÊM / CẬP NHẬT PHƯƠNG THỨC THANH TOÁN
    // ==========================================

    const saveModal = async () => {
        if (loading) return;

        if (!name.trim()) {
            showToast(
                'Tên phương thức không được để trống!',
                'error'
            );
            return;
        }

        const formData = new FormData();

        if (editData) {
            formData.append(
                'id_method',
                editData.id_method
            );
        }

        formData.append('name_method', name.trim());
        formData.append('code', code);

        if (iconFile) {
            formData.append('iconBase64', iconFile);
        }

        try {
            setLoading(true);

            if (editData) {
                await apiClient.put(
                    '/admin/payment/',
                    formData
                );
            } else {
                await apiClient.post(
                    '/admin/payment/',
                    formData
                );
            }

            showToast(
                editData
                    ? 'Cập nhật thành công!'
                    : 'Thêm mới thành công!',
                'success'
            );

            setModalOpen(false);

            await loadData(page);
        } catch (error) {
            console.error('SAVE PAYMENT METHOD ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Lưu thất bại!',
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // MỞ MODAL XÁC NHẬN XÓA
    // ==========================================

    const openDeleteConfirm = (id) => {
        setDeleteId(id);
        setConfirmOpen(true);
    };

    // ==========================================
    // XÓA PHƯƠNG THỨC THANH TOÁN
    // ==========================================

    const deletePayment = async () => {
        if (loading || deleteId == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/payment/id-payment=${encodeURIComponent(deleteId)}`
            );

            showToast(
                'Xóa thành công!',
                'success'
            );

            setConfirmOpen(false);
            setDeleteId(null);

            // Quay về trang trước nếu xóa phần tử cuối cùng
            const nextPage =
                methods.length === 1 && page > 0
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error('DELETE PAYMENT METHOD ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Xóa thất bại!',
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
        methods,
        loading,

        modalOpen,
        setModalOpen,

        editData,

        page,
        totalPages,

        name,
        setName,

        code,
        setCode,

        preview,

        confirmOpen,
        setConfirmOpen,

        loadData,

        openAdd,
        openEdit,

        handleFileChange,
        saveModal,

        openDeleteConfirm,
        deletePayment,
    };
}