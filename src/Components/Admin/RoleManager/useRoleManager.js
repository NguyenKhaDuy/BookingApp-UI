import { useEffect, useState } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

export default function useRoleManager() {
    const { showToast } = useToast();

    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [roleName, setRoleName] = useState('');

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    // ==========================================
    // LẤY DANH SÁCH QUYỀN
    // ==========================================

    const loadData = async (pageIndex = 0, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/admin/role/', {
                params: {
                    pageNo: pageIndex + 1,
                },
                signal,
            });

            if (signal?.aborted) return;

            const json = res.data;

            setRoles(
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

            console.error('LOAD ROLE ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Không thể tải dữ liệu Role!',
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
    // MỞ MODAL THÊM QUYỀN
    // ==========================================

    const openAdd = () => {
        setEditData(null);
        setRoleName('');
        setModalOpen(true);
    };

    // ==========================================
    // MỞ MODAL CẬP NHẬT QUYỀN
    // ==========================================

    const openEdit = (item) => {
        setEditData(item);
        setRoleName(item.role_name || '');
        setModalOpen(true);
    };

    // ==========================================
    // THÊM / CẬP NHẬT QUYỀN
    // ==========================================

    const saveModal = async () => {
        if (loading) return;

        if (!roleName.trim()) {
            showToast(
                'Tên role không được để trống!',
                'error'
            );
            return;
        }

        const payload = {
            id_role: editData?.id_role,
            role_name: roleName.trim(),
        };

        try {
            setLoading(true);

            if (editData) {
                await apiClient.put(
                    '/admin/role/',
                    payload
                );
            } else {
                await apiClient.post(
                    '/admin/role/',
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
            console.error('SAVE ROLE ERROR:', error);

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
    // XÓA QUYỀN
    // ==========================================

    const deleteRole = async () => {
        if (loading || deleteId == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/role/id-role=${encodeURIComponent(deleteId)}`
            );

            showToast(
                'Xóa Role thành công!',
                'success'
            );

            setConfirmOpen(false);
            setDeleteId(null);

            // Quay về trang trước nếu xóa phần tử cuối cùng
            const nextPage =
                roles.length === 1 && page > 0
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error('DELETE ROLE ERROR:', error);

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
        roles,
        loading,

        modalOpen,
        setModalOpen,

        editData,

        page,
        totalPages,

        roleName,
        setRoleName,

        confirmOpen,
        setConfirmOpen,

        loadData,

        openAdd,
        openEdit,
        saveModal,

        openDeleteConfirm,
        deleteRole,
    };
}