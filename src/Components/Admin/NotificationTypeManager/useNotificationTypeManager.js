import { useState, useEffect } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

const EMPTY_FORM = {
    type: '',
    description: '',
};

export default function useNotificationTypeManager() {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(false);

    const { showToast } = useToast();

    const [form, setForm] = useState({
        ...EMPTY_FORM,
    });

    const [confirmDelete, setConfirmDelete] = useState({
        open: false,
        id: null,
    });

    // ==========================================
    // LẤY DANH SÁCH LOẠI THÔNG BÁO
    // ==========================================

    const loadData = async (pageIndex = 0, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get(
                '/admin/notification-type/',
                {
                    params: {
                        pageNo: pageIndex + 1,
                    },
                    signal,
                }
            );

            if (signal?.aborted) return;

            const json = res.data;

            setPage(
                Math.max(
                    0,
                    (Number(json?.current_page) || pageIndex + 1) - 1
                )
            );

            setTotalPages(
                Math.max(1, Number(json?.total_page) || 1)
            );

            setData(
                Array.isArray(json?.data) ? json.data : []
            );
        } catch (error) {
            if (signal?.aborted || error.code === 'ERR_CANCELED') {
                return;
            }

            console.error(
                'Lỗi load danh sách loại thông báo:',
                error
            );

            showToast(
                error.response?.data?.message ||
                    'Không thể tải danh sách loại thông báo!',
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
    // MỞ MODAL THÊM LOẠI THÔNG BÁO
    // ==========================================

    const openAdd = () => {
        setEditing(null);

        setForm({
            ...EMPTY_FORM,
        });

        setModalOpen(true);
    };

    // ==========================================
    // MỞ MODAL CẬP NHẬT LOẠI THÔNG BÁO
    // ==========================================

    const openEdit = (item) => {
        setEditing(item.id);

        setForm({
            type: item.type || '',
            description: item.description || '',
        });

        setModalOpen(true);
    };

    // ==========================================
    // THÊM / CẬP NHẬT LOẠI THÔNG BÁO
    // ==========================================

    const handleSave = async () => {
        if (loading) return;

        if (!form.type.trim()) {
            showToast(
                'Loại thông báo không được để trống!',
                'error'
            );
            return;
        }

        const isEdit = editing != null;

        const payload = {
            type: form.type.trim(),
            description: form.description.trim(),
        };

        try {
            setLoading(true);

            if (isEdit) {
                await apiClient.put(
                    '/admin/notification-type/',
                    {
                        id: editing,
                        ...payload,
                    }
                );
            } else {
                await apiClient.post(
                    '/admin/notification-type/',
                    payload
                );
            }

            setModalOpen(false);
            setEditing(null);

            showToast(
                isEdit
                    ? 'Cập nhật thành công!'
                    : 'Thêm thành công!',
                'success'
            );

            await loadData(page);
        } catch (error) {
            console.error(
                'Lỗi lưu loại thông báo:',
                error
            );

            showToast(
                error.response?.data?.message ||
                    (isEdit
                        ? 'Cập nhật không thành công!'
                        : 'Thêm không thành công!'),
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // XÓA LOẠI THÔNG BÁO
    // ==========================================

    const confirmDeleteAction = async () => {
        const id = confirmDelete.id;

        if (loading || id == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/notification-type/id-type=${encodeURIComponent(id)}`
            );

            showToast(
                'Xóa thành công!',
                'success'
            );

            // Quay về trang trước nếu xóa phần tử cuối cùng
            const nextPage =
                data.length === 1 && page > 0
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error(
                'Lỗi xóa loại thông báo:',
                error
            );

            showToast(
                error.response?.data?.message ||
                    'Xóa thất bại!',
                'error'
            );
        } finally {
            setConfirmDelete({
                open: false,
                id: null,
            });

            setLoading(false);
        }
    };

    // ==========================================
    // RETURN
    // ==========================================

    return {
        data,

        page,
        totalPages,

        modalOpen,
        setModalOpen,

        editing,
        loading,

        form,
        setForm,

        confirmDelete,
        setConfirmDelete,

        loadData,

        openAdd,
        openEdit,

        handleSave,
        confirmDeleteAction,
    };
}