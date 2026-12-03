import { useEffect, useState, useContext } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';
import { UserContext } from '../../../Context/UserContext';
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

    const [types, setTypes] = useState([]);

    const [form, setForm] = useState({
        title: '',
        message: '',
        id_type: '',
        sendTo: 'ALL',
        userId: '',
    });

    const loadTypes = async () => {
        try {
            const res = await apiClient.get(`/admin/notification-type/select/`);
            const json = res.data;
            setTypes(json.data || []);
        } catch (err) {
            console.error('Load type error:', err);
        }
    };

    const loadData = async (pageIndex = 0) => {
        try {
            setLoading(true);
            const res = await apiClient.get(`/admin/notifications/?pageNo=${pageIndex + 1}`);

            const json = res.data;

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
            id_type: item.id_type || '',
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

    const handleSave = async () => {
        if (!staffId) {
            showToast('Không tìm thấy ID người đăng nhập. Vui lòng đăng nhập lại.', 'error');
            return;
        }
        if (!form.title.trim() || !form.message.trim() || !form.id_type) {
            showToast('Vui lòng nhập đầy đủ thông tin!', 'warning');
            return;
        }
        const method = editing ? 'PUT' : 'POST';

        const body = {
            id_notify: editing?.id_notify || null,
            title: form.title,
            message: form.message,
            id_type: String(form.id_type),
            idStaff: String(staffId),
        };

        try {
            setLoading(true);
            const res = await apiClient[method.toLowerCase()]('/admin/notification/', body);

            const json = res.data;

            await loadData(page);
            setModalOpen(false);
            setEditing(null);
            showToast('Lưu thành công!', 'success');
        } catch (err) {
            showToast(err.response?.data?.message || err.message || 'Lưu không thành công!', 'error');
        } finally {
            setLoading(false);
        }
    };

    const sendToAll = async () => {
        const body = {
            id_notification: form.id_notifi,
            dateTime: null,
            emailUser: [],
        };

        try {
            setLoading(true);
            const res = await apiClient.post('/admin/notification/send/all/', body);

            const json = res.data;

            showToast('Đã gửi thông báo cho toàn bộ người dùng!', 'success');
            return true;
        } catch (err) {
            console.error(err);
            showToast(err.response?.data?.message || 'Gửi thông báo thất bại!', 'error');
            return false;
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
            const res = await apiClient.post('/admin/notification/send/user/', body);

            const json = res.data;

            showToast(`Đã gửi thông báo cho ${form.userId}!`, 'success');
            return true;
        } catch (err) {
            console.error(err);
            showToast(err.response?.data?.message || 'Gửi thông báo thất bại!', 'error');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const sendNotification = async () => {
        if (!form.id_notifi || !form.title || !form.message) {
            showToast('Vui lòng chọn thông báo từ danh sách!', 'warning');
            return;
        }

        if (form.sendTo === 'USER' && !form.userId) {
            showToast('Vui lòng nhập Email/UserId người nhận!', 'warning');
            return;
        }

        const sent = form.sendTo === 'ALL' ? await sendToAll() : await sendToUser();
        if (!sent) return;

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
        types,
        form,
        setForm,
        loadData,
        selectNotification,
        openAdd,
        openEdit,
        handleSave,
        sendNotification,
    };
}
