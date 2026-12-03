import { useEffect, useState } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

export default function useServiceManager() {
    const { showToast } = useToast();

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const [serviceName, setServiceName] = useState('');

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [icon, setIcon] = useState(null);
    const [preview, setPreview] = useState('');

    // ==========================================
    // LẤY DANH SÁCH DỊCH VỤ
    // ==========================================

    const loadData = async (pageIndex = 0, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/service/', {
                params: {
                    pageNo: pageIndex + 1,
                },
                signal,
            });

            if (signal?.aborted) return;

            const json = res.data;

            setServices(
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

            console.error('LOAD SERVICE ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Không thể tải dữ liệu dịch vụ!',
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
    // MỞ MODAL THÊM DỊCH VỤ
    // ==========================================

    const openAdd = () => {
        setEditData(null);
        setServiceName('');
        setIcon(null);
        setPreview('');
        setModalOpen(true);
    };

    // ==========================================
    // MỞ MODAL CẬP NHẬT DỊCH VỤ
    // ==========================================

    const openEdit = (item) => {
        setEditData(item);
        setServiceName(item.nameService || '');
        setIcon(null);

        setPreview(
            item.icon
                ? `data:image/png;base64,${item.icon}`
                : ''
        );

        setModalOpen(true);
    };

    // ==========================================
    // CHỌN HÌNH ẢNH DỊCH VỤ
    // ==========================================

    const handleSelectImage = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        setIcon(file);
        setPreview(URL.createObjectURL(file));
    };

    // Giải phóng URL hình ảnh khi thay đổi hoặc unmount
    useEffect(() => {
        return () => {
            if (preview?.startsWith('blob:')) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    // ==========================================
    // THÊM / CẬP NHẬT DỊCH VỤ
    // ==========================================

    const saveModal = async () => {
        if (loading) return;

        if (!serviceName.trim()) {
            showToast(
                'Tên dịch vụ không được để trống!',
                'error'
            );
            return;
        }

        const formData = new FormData();

        if (editData) {
            formData.append(
                'id_service',
                editData.id_service
            );
        }

        formData.append(
            'name_service',
            serviceName.trim()
        );

        // Chỉ gửi ảnh khi người dùng chọn ảnh mới
        if (icon) {
            formData.append('icon', icon);
        }

        try {
            setLoading(true);

            if (editData) {
                await apiClient.put(
                    '/admin/service/',
                    formData
                );
            } else {
                await apiClient.post(
                    '/admin/service/',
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
            console.error('SAVE SERVICE ERROR:', error);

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
    // XÓA DỊCH VỤ
    // ==========================================

    const deleteService = async () => {
        if (loading || deleteId == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/service/id=${encodeURIComponent(deleteId)}`
            );

            showToast(
                'Xóa dịch vụ thành công!',
                'success'
            );

            setConfirmOpen(false);
            setDeleteId(null);

            // Quay về trang trước nếu xóa phần tử cuối cùng
            const nextPage =
                services.length === 1 && page > 0
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error('DELETE SERVICE ERROR:', error);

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
        services,
        loading,

        modalOpen,
        setModalOpen,

        editData,

        serviceName,
        setServiceName,

        confirmOpen,
        setConfirmOpen,

        page,
        totalPages,

        preview,

        loadData,

        openAdd,
        openEdit,

        handleSelectImage,
        saveModal,

        openDeleteConfirm,
        deleteService,
    };
}