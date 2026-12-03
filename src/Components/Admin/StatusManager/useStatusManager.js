import { useState, useEffect } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

export default function useStatusManager() {
    const { showToast } = useToast();

    const [statuses, setStatuses] = useState([]);
    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [nameStatus, setNameStatus] = useState('');
    const [description, setDescription] = useState('');

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    // ==========================================
    // LẤY DANH SÁCH TRẠNG THÁI
    // ==========================================

    const loadData = async (pageIndex = 0, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/admin/status/', {
                params: {
                    pageNo: pageIndex + 1,
                },
                signal,
            });

            if (signal?.aborted) return;

            const json = res.data;

            setStatuses(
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

            console.error('LOAD STATUS ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Không thể tải dữ liệu trạng thái!',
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
    // MỞ MODAL THÊM TRẠNG THÁI
    // ==========================================

    const openAdd = () => {
        setEditData(null);
        setNameStatus('');
        setDescription('');
        setModalOpen(true);
    };

    // ==========================================
    // MỞ MODAL CẬP NHẬT TRẠNG THÁI
    // ==========================================

    const openEdit = (item) => {
        setEditData(item);
        setNameStatus(item.nameStatus || '');
        setDescription(item.description || '');
        setModalOpen(true);
    };

    // ==========================================
    // THÊM / CẬP NHẬT TRẠNG THÁI
    // ==========================================

    const saveModal = async () => {
        if (loading) return;

        if (!nameStatus.trim()) {
            showToast(
                'Tên trạng thái không được để trống!',
                'error'
            );
            return;
        }

        const payload = {
            id_status: editData?.id_status,
            nameStatus: nameStatus.trim(),
            description: description.trim(),
        };

        try {
            setLoading(true);

            if (editData) {
                await apiClient.put(
                    '/admin/status/',
                    payload
                );
            } else {
                await apiClient.post(
                    '/admin/status/',
                    payload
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
            console.error('SAVE STATUS ERROR:', error);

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
    // XÓA TRẠNG THÁI
    // ==========================================

    const deleteStatus = async () => {
        if (loading || deleteId == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/status/id-status=${encodeURIComponent(deleteId)}`
            );

            showToast(
                'Xóa trạng thái thành công!',
                'success'
            );

            setConfirmOpen(false);
            setDeleteId(null);

            // Quay về trang trước nếu xóa phần tử cuối cùng
            const nextPage =
                statuses.length === 1 && page > 0
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error('DELETE STATUS ERROR:', error);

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
        statuses,
        loading,

        modalOpen,
        setModalOpen,

        editData,

        page,
        totalPages,

        nameStatus,
        setNameStatus,

        description,
        setDescription,

        confirmOpen,
        setConfirmOpen,

        loadData,

        openAdd,
        openEdit,

        saveModal,

        openDeleteConfirm,
        deleteStatus,
    };
}