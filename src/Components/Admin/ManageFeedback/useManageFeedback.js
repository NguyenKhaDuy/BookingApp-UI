import { useState, useEffect, useContext, useRef } from 'react';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';
import { UserContext } from '../../../Context/UserContext';
import { hasReply } from './feedbackUtils';
export default function useManageFeedback() {
    const { user } = useContext(UserContext);
    const sendingRef = useRef(false);
    const [sending, setSending] = useState(false);
    const getUserId = () => {
        let stored = null;
        try {
            stored = JSON.parse(localStorage.getItem('user') || 'null');
        } catch {}
        return user?.id_user || user?.idUser || stored?.id_user || stored?.idUser;
    };
    const [requests, setRequests] = useState([]);
    const [selected, setSelected] = useState(null);
    const [reply, setReply] = useState('');
    const [loadingDetail, setLoadingDetail] = useState(false);
    const token = getCookie('token');
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const loadData = async (pageIndex) => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/feedback/?pageNo=${pageIndex + 1}`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });
            const json = await res.json();
            if (!res.ok) throw new Error(json.message || 'Không thể tải feedback');
            setRequests(Array.isArray(json.data) ? json.data : []);
            setTotalPages(Math.max(1, Number(json.total_page) || 1));
            setPage(Math.max(0, (Number(json.current_page) || pageIndex + 1) - 1));
        } catch (err) {
            setRequests([]);
            showToast(err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(page);
    }, [page]);

    // API LẤY DETAIL
    const openDetail = async (id_feedback) => {
        try {
            setSelected(null);
            setReply('');
            setLoadingDetail(true);
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/feedback/id=${encodeURIComponent(id_feedback)}`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });
            const json = await res.json();
            if (!res.ok || !json.data) throw new Error(json.message || 'Không thể tải feedback');
            setReply('');
            setSelected(json.data);
        } catch (err) {
            showToast(err.message || 'Không thể tải chi tiết', 'error');
        } finally {
            setLoadingDetail(false);
            setLoading(false);
        }
    };

    const handleReply = async () => {
        if (!selected || sendingRef.current || !reply.trim()) return;
        if (hasReply(selected)) {
            showToast('Feedback đã được phản hồi.', 'error');
            return;
        }
        const staffId = getUserId();
        if (!staffId) {
            showToast('Không tìm thấy ID người dùng. Vui lòng đăng nhập lại.', 'error');
            return;
        }
        sendingRef.current = true;
        setSending(true);

        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/feedback/reply/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify({
                    body: reply.trim(),
                    id_feedback: String(selected.id_feedback),
                    staffId,
                }),
            });

            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                if (res.status === 409) {
                    await openDetail(selected.id_feedback);
                    await loadData(page);
                }
                throw new Error(json.message || 'Gửi phản hồi thất bại');
            }

            // Xử lý UI sau khi gửi thành công
            setReply('');
            showToast(json.message || 'Gửi phản hồi thành công!', 'success');
            setSelected(null);
            await loadData(page);
        } catch (err) {
            console.error('Lỗi khi gửi reply:', err);
            showToast(err.message || 'Gửi phản hồi thất bại', 'error');
        } finally {
            setLoading(false);
            sendingRef.current = false;
            setSending(false);
        }
    };
    return {
        requests,
        selected,
        setSelected,
        reply,
        setReply,
        loadingDetail,
        page,
        setPage,
        totalPages,
        loading,
        sending,
        openDetail,
        handleReply,
    };
}
