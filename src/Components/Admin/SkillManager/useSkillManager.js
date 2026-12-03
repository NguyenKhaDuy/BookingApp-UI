import { useState, useEffect } from 'react';
import axios from 'axios';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api';

export default function useSkillManager() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const [skillName, setSkillName] = useState('');

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const token = getCookie('token');

    const loadData = async (p = 0) => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/admin/skill/?pageNo=${p + 1}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setSkills(res.data.data || []);
            setTotalPages(res.data.total_page || 0);
            setPage(p);
        } catch (err) {
            console.error(err);
            showToast('Không thể tải dữ liệu kỹ năng!', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const openAdd = () => {
        setEditData(null);
        setSkillName('');
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditData(item);
        setSkillName(item.skill_name);
        setModalOpen(true);
    };

    const saveModal = async () => {
        if (!skillName.trim()) {
            showToast('Tên kỹ năng không được để trống!', 'error');
            return;
        }

        try {
            setLoading(true);

            const payload = {
                id_skill: editData?.id_skill,
                skill_name: skillName,
            };

            await axios({
                method: editData ? 'put' : 'post',
                url: `${API_BASE_URL}/admin/skill/`,
                data: payload,
                headers: { Authorization: `Bearer ${token}` },
            });

            showToast(editData ? 'Cập nhật thành công!' : 'Thêm mới thành công!', 'success');
            setModalOpen(false);
            await loadData(page);
        } catch (err) {
            console.error(err);
            showToast('Lưu thất bại!', 'error');
        } finally {
            setLoading(false);
        }
    };

    const openDeleteConfirm = (id) => {
        setDeleteId(id);
        setConfirmOpen(true);
    };

    const deleteSkill = async () => {
        if (!deleteId) return;
        try {
            setLoading(true);
            await axios.delete(`${API_BASE_URL}/admin/skill/id-skill=${deleteId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            showToast('Xoá kỹ năng thành công!', 'success');
            setConfirmOpen(false);
            await loadData(page);
        } catch (err) {
            console.error(err);
            showToast('Xoá thất bại!', 'error');
        } finally {
            setLoading(false);
        }
    };
    return {
        skills,
        loading,
        modalOpen,
        editData,
        skillName,
        setSkillName,
        setModalOpen,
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
