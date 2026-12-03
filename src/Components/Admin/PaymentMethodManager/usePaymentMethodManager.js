import { useEffect, useState } from 'react';
import axios from 'axios';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';

export default function usePaymentMethodManager() {
    const [methods, setMethods] = useState([]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    // Modal fields
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [iconFile, setIconFile] = useState(null);
    const [preview, setPreview] = useState(null);

    // Confirm delete popup
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const token = getCookie('token');

    const loadData = async (p = 0) => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/admin/paymentmethod/?pageNo=${p + 1}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setMethods(res.data.data || []);
            setTotalPages(res.data.total_page || 0);
            setPage(p);
        } catch (err) {
            console.error(err);
            showToast('Không thể tải dữ liệu phương thức thanh toán!', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const openAdd = () => {
        setEditData(null);
        setName('');
        setCode('');
        setIconFile(null);
        setPreview(null);
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditData(item);
        setName(item.name_method);
        setCode(item.code);
        setPreview(item.iconBase64 ? `data:image/png;base64,${item.iconBase64}` : null);
        setIconFile(null);
        setModalOpen(true);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setIconFile(file);

        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const saveModal = async () => {
        if (!name.trim()) {
            showToast('Tên phương thức không được để trống!', 'error');
            return;
        }

        const formData = new FormData();
        if (editData) formData.append('id_method', editData.id_method);
        formData.append('name_method', name);
        formData.append('code', code);

        if (iconFile) {
            formData.append('iconBase64', iconFile);
        }

        try {
            setLoading(true);
            await axios({
                method: editData ? 'put' : 'post',
                url: `${API_BASE_URL}/admin/payment/`,
                data: formData,
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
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

    const deletePayment = async () => {
        if (!deleteId) return;
        try {
            setLoading(true);
            await axios.delete(`${API_BASE_URL}/admin/payment/id-payment=${deleteId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            showToast('Xoá thành công!', 'success');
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
        methods,
        loading,
        modalOpen,
        setModalOpen,
        editData,
        page,
        totalPages,
        name,
        setName,
        code,
        setCode,
        preview,
        confirmOpen,
        setConfirmOpen,
        loadData,
        openAdd,
        openEdit,
        handleFileChange,
        saveModal,
        openDeleteConfirm,
        deletePayment,
    };
}
