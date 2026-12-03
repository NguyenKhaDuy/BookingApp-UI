import { useEffect, useState, useContext } from 'react';
import { UserContext } from '../../../Context/UserContext';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';
export default function useNotificationManager() {
    const { user } = useContext(UserContext);
    let storedUser = null;
    try {
        storedUser = JSON.parse(localStorage.getItem('user') || 'null');
    } catch {}
    const staffId = user?.id_user || user?.idUser || storedUser?.id_user || storedUser?.idUser || '';
    const [detail, setDetail] = useState(null);
    const [data, setData] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const [deleteId, setDeleteId] = useState(null);
    const [loadingDelete, setLoadingDelete] = useState(false);

    const [types, setTypes] = useState([]);

    const [form, setForm] = useState({
        title: '',
        message: '',
        id_type: '',
        sendTo: 'ALL',
        userId: '',
    });

    const token = getCookie('token');

    const loadTypes = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/admin/notification-type/select/`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });
            const json = await res.json();
            setTypes(json.data || []);
        } catch (err) {
            console.error('Load type error:', err);
        }
    };

    const loadData = async (pageIndex = 0) => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/notifications/?pageNo=${pageIndex + 1}`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });

            const json = await res.json();
            if (!res.ok) return console.error('Load error:', json);

            setData(json.data || []);
            setTotalPages(json.total_page || 1);
            setPage((json.current_page || 1) - 1);
        } catch (err) {
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(0);
        loadTypes();
    }, []);

    const selectNotification = (item) => {
        setForm({
            id_notifi: item.id_notify,
            title: item.title,
            message: item.message,
            type: item.type,
            id_type: '',
            sendTo: 'ALL',
            userId: '',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const openAdd = () => {
        setEditing(null);
        setForm({ title: '', message: '', id_type: '', sendTo: 'ALL', userId: '' });
        setModalOpen(true);
    };

    const openEdit = async (item) => {
        if (types.length === 0) await loadTypes();
        setEditing(item);

        setForm({
            title: item.title,
            message: item.message,
            id_type: item.id_type,
            sendTo: 'ALL',
            userId: '',
        });

        setModalOpen(true);
    };

    const handleDelete = (id) => {
        setDeleteId(id);
    };

    const confirmDelete = async () => {
        if (!deleteId) return;
        setLoadingDelete(true);

        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/notifications/id=${deleteId}`, {
                method: 'DELETE',
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });

            const json = await res.json();
            if (!res.ok) {
                showToast(json.message || 'Xóa không thành công!', 'error');
                return;
            }

            loadData(page);
            showToast('Xóa thành công!', 'success');
        } catch (err) {
            showToast('Xóa không thành công!', 'error');
        } finally {
            setLoading(false);
            setLoadingDelete(false);
            setDeleteId(null);
        }
    };

    const cancelDelete = () => setDeleteId(null);

    const handleSave = async () => {
        if (!staffId) {
            showToast('Không tìm thấy ID người đăng nhập.', 'error');
            return;
        }
        if (!form.title.trim() || !form.message.trim() || !form.id_type) {
            showToast('Vui lòng nhập đầy đủ thông tin thông báo.', 'warning');
            return;
        }
        const method = editing ? 'PUT' : 'POST';
        const url = `${API_BASE_URL}/admin/notification/`;

        const body = {
            id_notify: editing?.id_notify || null,
            title: form.title,
            message: form.message,
            id_type: String(form.id_type),
            idStaff: String(staffId),
        };

        try {
            setLoading(true);
            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(body),
            });

            const json = await res.json();
            if (!res.ok) {
                showToast(json.message || 'Lưu không thành công!', 'error');
                return;
            }

            loadData(page);
            setModalOpen(false);
            setEditing(null);
            showToast('Lưu thành công!', 'success');
        } catch (err) {
            showToast('Lưu không thành công!', 'error');
        } finally {
            setLoading(false);
        }
    };

    // GỬI THÔNG BÁO

    const sendToAll = async () => {
        const body = {
            id_notification: form.id_notifi,
            dateTime: null,
            emailUser: [],
        };

        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/notification/send/all/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(body),
            });

            const json = await res.json();
            if (!res.ok) throw new Error(json.message);
            showToast('Đã gửi thông báo cho toàn bộ người dùng!', 'success');
        } catch (err) {
            console.error(err);
            showToast('Gửi thông báo thất bại!', 'error');
        } finally {
            setLoading(false);
        }
    };

    const sendToUser = async () => {
        const body = {
            id_notification: form.id_notifi,
            dateTime: null,
            emailUser: [form.userId],
        };

        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/notification/send/user/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(body),
            });

            const json = await res.json();
            if (!res.ok) throw new Error(json.message);
            showToast(`Đã gửi thông báo cho ${form.userId}!`, 'success');
        } catch (err) {
            console.error(err);
            showToast('Gửi thông báo thất bại!', 'error');
        } finally {
            setLoading(false);
        }
    };

    const sendNotification = async () => {
        if (!form.title || !form.message) {
            showToast('Vui lòng nhập tiêu đề và nội dung!', 'warning');
            return;
        }

        if (form.sendTo === 'USER' && !form.userId) {
            showToast('Vui lòng nhập Email/UserId người nhận!', 'warning');
            return;
        }

        if (form.sendTo === 'ALL') {
            await sendToAll();
        } else {
            await sendToUser();
        }

        // reset form sau khi gửi
        setForm({ id_notifi: '', title: '', message: '', id_type: '', sendTo: 'ALL', userId: '' });
    };
    return {
        detail,
        setDetail,
        data,
        modalOpen,
        setModalOpen,
        editing,
        page,
        totalPages,
        loading,
        deleteId,
        loadingDelete,
        types,
        form,
        setForm,
        loadData,
        selectNotification,
        openAdd,
        openEdit,
        handleDelete,
        confirmDelete,
        cancelDelete,
        handleSave,
        sendNotification,
    };
}
