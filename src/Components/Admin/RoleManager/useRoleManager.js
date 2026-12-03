import { useEffect, useState } from 'react';
import axios from 'axios';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';
export default function useRoleManager() {
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [page, setPage] = useState(0); // page index (0-based)
    const [totalPages, setTotalPages] = useState(0);

    // Modal fields
    const [roleName, setRoleName] = useState('');

    // Confirm delete popup
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const token = getCookie('token');

    const loadData = async (p = 0) => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/admin/role/?pageNo=${p + 1}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setRoles(res.data.data || []);
            setTotalPages(res.data.total_page || 0);
            setPage(p);
        } catch (err) {
            console.error(err);
            showToast('Không thể tải dữ liệu Role!', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const openAdd = () => {
        setEditData(null);
        setRoleName('');
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditData(item);
        setRoleName(item.role_name);
        setModalOpen(true);
    };

    const saveModal = async () => {
        if (!roleName.trim()) {
            showToast('Tên role không được để trống!', 'error');
            return;
        }

        try {
            setLoading(true);

            const payload = {
                id_role: editData?.id_role,
                role_name: roleName,
            };

            await axios({
                method: editData ? 'put' : 'post',
                url: `${API_BASE_URL}/admin/role/`,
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

    const deleteRole = async () => {
        if (!deleteId) return;
        try {
            setLoading(true);
            await axios.delete(`${API_BASE_URL}/admin/role/id-role=${deleteId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            showToast('Xoá Role thành công!', 'success');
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
