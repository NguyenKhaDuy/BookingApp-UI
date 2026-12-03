import { useState, useEffect } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

export default function useSkillManager() {
    const { showToast } = useToast();

    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const [skillName, setSkillName] = useState('');

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    // ==========================================
    // LẤY DANH SÁCH KỸ NĂNG
    // ==========================================

    const loadData = async (pageIndex = 0, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/admin/skill/', {
                params: {
                    pageNo: pageIndex + 1,
                },
                signal,
            });

            if (signal?.aborted) return;

            const json = res.data;

            setSkills(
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

            console.error('LOAD SKILL ERROR:', error);

            showToast(
                error.response?.data?.message ||
                    'Không thể tải dữ liệu kỹ năng!',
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
    // MỞ MODAL THÊM KỸ NĂNG
    // ==========================================

    const openAdd = () => {
        setEditData(null);
        setSkillName('');
        setModalOpen(true);
    };

    // ==========================================
    // MỞ MODAL CẬP NHẬT KỸ NĂNG
    // ==========================================

    const openEdit = (item) => {
        setEditData(item);
        setSkillName(item.skill_name || '');
        setModalOpen(true);
    };

    // ==========================================
    // THÊM / CẬP NHẬT KỸ NĂNG
    // ==========================================

    const saveModal = async () => {
        if (loading) return;

        if (!skillName.trim()) {
            showToast(
                'Tên kỹ năng không được để trống!',
                'error'
            );
            return;
        }

        const payload = {
            id_skill: editData?.id_skill,
            skill_name: skillName.trim(),
        };

        try {
            setLoading(true);

            if (editData) {
                await apiClient.put(
                    '/admin/skill/',
                    payload
                );
            } else {
                await apiClient.post(
                    '/admin/skill/',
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
            console.error('SAVE SKILL ERROR:', error);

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
    // XÓA KỸ NĂNG
    // ==========================================

    const deleteSkill = async () => {
        if (loading || deleteId == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/skill/id-skill=${encodeURIComponent(deleteId)}`
            );

            showToast(
                'Xóa kỹ năng thành công!',
                'success'
            );

            setConfirmOpen(false);
            setDeleteId(null);

            // Quay về trang trước nếu xóa phần tử cuối cùng
            const nextPage =
                skills.length === 1 && page > 0
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error('DELETE SKILL ERROR:', error);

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
        skills,
        loading,

        modalOpen,
        setModalOpen,

        editData,

        skillName,
        setSkillName,

        page,
        totalPages,

        confirmOpen,
        setConfirmOpen,

        loadData,

        openAdd,
        openEdit,

        saveModal,

        openDeleteConfirm,
        deleteSkill,
    };
}