import { useState, useEffect } from 'react';
import axios from 'axios';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';

export default function useStatusManager() {
    const [statuses, setStatuses] = useState([]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [nameStatus, setNameStatus] = useState('');
    const [description, setDescription] = useState('');

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const token = getCookie('token');

    const loadData = async (p = 0) => {
        try {
            setLoading(true);

            const res = await axios.get(`${API_BASE_URL}/admin/status/?pageNo=${p + 1}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setStatuses(res.data.data || []);
            setTotalPages(res.data.total_page || 0);
            setPage(p);
        } catch (err) {
            console.error(err);
            showToast('Không thể tải dữ liệu Status!', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const openAdd = () => {
        setEditData(null);
        setNameStatus('');
        setDescription('');
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditData(item);
        setNameStatus(item.nameStatus || '');
        setDescription(item.description || '');
        setModalOpen(true);
    };

    const saveModal = async () => {
        if (!nameStatus.trim()) {
            showToast('Tên trạng thái không được để trống!', 'error');
            return;
        }

        try {
            setLoading(true);

            const payload = {
                id_status: editData?.id_status,
                nameStatus,
                description,
            };

            await axios({
                method: editData ? 'put' : 'post',
                url: `${API_BASE_URL}/admin/status/`,
                data: payload,
                headers: { Authorization: `Bearer ${token}` },
            });

            showToast(editData ? 'Cập nhật thành công!' : 'Thêm mới thành công!', 'success');
            setModalOpen(false);
            loadData(page);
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

    const deleteStatus = async () => {
        if (!deleteId) return;

        try {
            setLoading(true);
            await axios.delete(`${API_BASE_URL}/admin/status/id-status=${deleteId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            showToast('Xoá trạng thái thành công!', 'success');
            setConfirmOpen(false);
            loadData(page);
        } catch (err) {
            console.error(err);
            showToast('Xoá thất bại!', 'error');
        } finally {
            setLoading(false);
        }
    };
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
