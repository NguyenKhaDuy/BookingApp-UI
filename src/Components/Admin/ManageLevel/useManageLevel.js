import { useEffect, useState } from 'react';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';
export default function useManageLevel() {
    const [levels, setLevels] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

    // Modal State
    const [modalOpen, setModalOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const [formData, setFormData] = useState({
        id_level: null,
        level: '',
        description: '',
    });

    const token = getCookie('token');

    // LOAD DATA
    const loadData = async (pageNum = 1) => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/level/?pageNo=${pageNum}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
            });

            const data = await res.json();
            if (data?.data) {
                setLevels(data.data);
                setPage(data.current_page);
                setTotalPages(data.total_page);
            } else {
                setLevels([]);
            }
        } catch (err) {
            console.error('Lỗi load level:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(1);
    }, []);

    // OPEN ADD MODAL
    const handleAdd = () => {
        setIsEdit(false);
        setFormData({ id_level: null, level: '', description: '' });
        setModalOpen(true);
    };

    // OPEN EDIT MODAL
    const handleEdit = (item) => {
        setIsEdit(true);
        setFormData({
            id_level: item.id_level,
            level: item.level,
            description: item.description,
        });
        setModalOpen(true);
    };

    // SAVE (ADD OR EDIT)
    const handleSave = async () => {
        try {
            setLoading(true);
            const url = isEdit ? `${API_BASE_URL}/admin/level/` : `${API_BASE_URL}/admin/level/`;

            const method = isEdit ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(formData),
            });

            console.log(formData);

            const result = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(result.message || 'Lưu thất bại');
            setModalOpen(false);
            showToast(`Lưu thành công`, 'success');
            loadData(page);
        } catch (err) {
            showToast(`Lỗi lưu level: ${err}`, 'error');
        } finally {
            setLoading(false);
        }
    };

    // DELETE
    const handleDelete = async (id) => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/level/id-level=${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: token ? `Bearer ${token}` : '',
                },
            });
            if (!res.ok) {
                const result = await res.json().catch(() => ({}));
                throw new Error(result.message || 'Xóa thất bại');
            }
            setConfirmDeleteId(null);
            showToast(`Xóa thành công`, 'success');
            loadData(page);
        } catch (err) {
            showToast(`Lỗi xoá level: ${err}`, 'error');
        } finally {
            setLoading(false);
        }
    };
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
