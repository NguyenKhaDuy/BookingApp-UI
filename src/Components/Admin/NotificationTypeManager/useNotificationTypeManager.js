import { useState, useEffect } from 'react';
import axios from 'axios';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';

export default function useNotificationTypeManager() {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const [form, setForm] = useState({
        type: '',
        description: '',
    });
    const [confirmDelete, setConfirmDelete] = useState({
        open: false,
        id: null,
    });

    const token = getCookie('token');

    // Load danh sách loại thông báo
    const loadData = async (pageIndex = 0) => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/admin/notification-type/`, {
                params: { pageNo: pageIndex + 1 },
                headers: {
                    Authorization: token ? `Bearer ${token}` : '',
                    'Content-Type': 'application/json',
                },
                withCredentials: true,
            });

            const json = res.data;
            setPage(json.current_page - 1);
            setTotalPages(json.total_page);
            setData(json.data || []);
        } catch (error) {
            console.error('Lỗi load danh sách loại thông báo:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(0);
    }, []);

    // Mở modal thêm
    const openAdd = () => {
        setEditing(null);
        setForm({ type: '', description: '' });
        setModalOpen(true);
    };

    // Mở modal chỉnh sửa
    const openEdit = (item) => {
        setEditing(item.id);
        setForm({ type: item.type, description: item.description });
        setModalOpen(true);
    };

    // API tạo loại thông báo
    const createType = async () => {
        try {
            setLoading(true);
            const res = await axios.post(`${API_BASE_URL}/admin/notification-type/`, form, {
                headers: {
                    Authorization: token ? `Bearer ${token}` : '',
                    'Content-Type': 'application/json',
                },
                withCredentials: true,
            });
            loadData(page);
            setModalOpen(false);
            showToast('Thêm thành công', 'success');
        } catch (err) {
            showToast('Thêm không thành công', 'error');
        } finally {
            setLoading(false);
        }
    };

    // API cập nhật loại thông báo
    const updateType = async () => {
        try {
            const body = {
                id: editing,
                type: form.type,
                description: form.description,
            };
            setLoading(true);
            const res = await axios.put(`${API_BASE_URL}/admin/notification-type/`, body, {
                headers: {
                    Authorization: token ? `Bearer ${token}` : '',
                    'Content-Type': 'application/json',
                },
                withCredentials: true,
            });
            loadData(page);
            setModalOpen(false);
            setEditing(null);
            showToast('Cập nhật thành công', 'success');
        } catch (err) {
            console.error('UPDATE ERROR:', err);
            showToast('Cập nhật không thành công', 'error');
        } finally {
            setLoading(false);
        }
    };

    // Lưu form
    const handleSave = () => {
        if (!form.type.trim()) {
            showToast('Loại thông báo không được để trống!', 'error');
            return;
        }
        if (editing) updateType();
        else createType();
    };

    // API xóa loại thông báo
    const confirmDeleteAction = async () => {
        const id = confirmDelete.id;
        try {
            setLoading(true);
            await axios.delete(`${API_BASE_URL}/admin/notification-type/id-type=${id}`, {
                headers: {
                    Authorization: token ? `Bearer ${token}` : '',
                },
            });

            showToast('Xóa thành công', 'success');
            loadData(page);
        } catch (err) {
            console.error('DELETE ERROR:', err);
            showToast('Xóa thất bại', 'error');
        } finally {
            setConfirmDelete({ open: false, id: null });
            setLoading(false);
        }
    };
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
