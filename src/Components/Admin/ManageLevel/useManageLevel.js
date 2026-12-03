import { useEffect, useState } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

export default function useManageLevel() {
    const [levels, setLevels] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(false);

    const { showToast } = useToast();

    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const [formData, setFormData] = useState({
        id_level: null,
        level: '',
        description: '',
    });

    // ==========================================
    // LẤY DANH SÁCH CẤP BẬC
    // ==========================================

    const loadData = async (pageNum = 1, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/admin/level/', {
                params: {
                    pageNo: pageNum,
                },
                signal,
            });

            if (signal?.aborted) return;

            const data = res.data;

            setLevels(
                Array.isArray(data?.data) ? data.data : []
            );

            setPage(Number(data?.current_page) || pageNum);
            setTotalPages(Number(data?.total_page) || 0);
        } catch (error) {
            if (signal?.aborted || error.code === 'ERR_CANCELED') {
                return;
            }

            console.error('Lỗi load level:', error);

            showToast(
                error.response?.data?.message ||
                    'Không thể tải danh sách cấp bậc!',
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

        loadData(1, controller.signal);

        return () => controller.abort();
    }, []);

    // ==========================================
    // MỞ MODAL THÊM CẤP BẬC
    // ==========================================

    const handleAdd = () => {
        setIsEdit(false);

        setFormData({
            id_level: null,
            level: '',
            description: '',
        });

        setModalOpen(true);
    };

    // ==========================================
    // MỞ MODAL CẬP NHẬT CẤP BẬC
    // ==========================================

    const handleEdit = (item) => {
        setIsEdit(true);

        setFormData({
            id_level: item.id_level,
            level: item.level,
            description: item.description,
        });

        setModalOpen(true);
    };

    // ==========================================
    // THÊM / CẬP NHẬT CẤP BẬC
    // ==========================================

    const handleSave = async () => {
        if (loading) return;

        try {
            setLoading(true);

            if (isEdit) {
                await apiClient.put('/admin/level/', formData);
            } else {
                await apiClient.post('/admin/level/', formData);
            }

            setModalOpen(false);

            showToast(
                isEdit
                    ? 'Cập nhật cấp bậc thành công!'
                    : 'Thêm cấp bậc thành công!',
                'success'
            );

            await loadData(page);
        } catch (error) {
            console.error('Lỗi lưu level:', error);

            showToast(
                error.response?.data?.message ||
                    error.message ||
                    'Lưu cấp bậc thất bại!',
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // XÓA CẤP BẬC
    // ==========================================

    const handleDelete = async (id) => {
        if (loading || id == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/level/id-level=${encodeURIComponent(id)}`
            );

            setConfirmDeleteId(null);

            showToast('Xóa cấp bậc thành công!', 'success');

            // Quay về trang trước nếu xóa phần tử cuối cùng
            const nextPage =
                levels.length === 1 && page > 1
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error('Lỗi xóa level:', error);

            showToast(
                error.response?.data?.message ||
                    error.message ||
                    'Xóa cấp bậc thất bại!',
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
        levels,

        page,
        totalPages,
        loading,

        confirmDeleteId,
        setConfirmDeleteId,

        modalOpen,
        setModalOpen,

        isEdit,

        formData,
        setFormData,

        loadData,

        handleAdd,
        handleEdit,
        handleSave,
        handleDelete,
    };
}