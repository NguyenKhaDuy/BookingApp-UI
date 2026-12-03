import { useEffect, useState } from 'react';
import axios from 'axios';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';
export default function useServiceManager() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const [serviceName, setServiceName] = useState('');

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const token = getCookie('token');

    const [icon, setIcon] = useState(null);
    const [preview, setPreview] = useState('');

    // LOAD DATA
    const loadData = async (p = 0) => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/service/?pageNo=${p + 1}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setServices(res.data.data || []);
            setTotalPages(res.data.total_page || 0);
            setPage(p);
        } catch (err) {
            console.error(err);
            showToast('Không thể tải dữ liệu dịch vụ!', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // OPEN ADD
    const openAdd = () => {
        setEditData(null);
        setServiceName('');
        setIcon(null);
        setPreview('');
        setModalOpen(true);
    };

    // OPEN EDIT
    const openEdit = (item) => {
        setEditData(item);
        setServiceName(item.nameService);
        setIcon(null);

        if (item.icon) {
            setPreview(`data:image/png;base64,${item.icon}`);
        } else {
            setPreview('');
        }

        setModalOpen(true);
    };

    const handleSelectImage = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setIcon(file);

        setPreview(URL.createObjectURL(file));
    };

    // SAVE
    const saveModal = async () => {
        if (!serviceName.trim()) {
            showToast('Tên dịch vụ không được để trống!', 'error');
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            if (editData) {
                formData.append('id_service', editData.id_service);
            }

            formData.append('name_service', serviceName);

            // chỉ gửi khi người dùng chọn ảnh mới
            if (icon) {
                formData.append('icon', icon);
            }

            await axios({
                method: editData ? 'put' : 'post',
                url: `${API_BASE_URL}/admin/service/`,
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
            console.log(err);
            showToast('Lưu thất bại!', 'error');
        } finally {
            setLoading(false);
        }
    };

    // DELETE CONFIRM
    const openDeleteConfirm = (id) => {
        setDeleteId(id);
        setConfirmOpen(true);
    };

    // DELETE
    const deleteService = async () => {
        if (!deleteId) return;

        try {
            setLoading(true);
            await axios.delete(`${API_BASE_URL}/admin/service/id=${deleteId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            showToast('Xoá dịch vụ thành công!', 'success');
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
        services,
        loading,
        modalOpen,
        setModalOpen,
        editData,
        serviceName,
        setServiceName,
        confirmOpen,
        setConfirmOpen,
        page,
        totalPages,
        preview,
        loadData,
        openAdd,
        openEdit,
        handleSelectImage,
        saveModal,
        openDeleteConfirm,
        deleteService,
    };
}
