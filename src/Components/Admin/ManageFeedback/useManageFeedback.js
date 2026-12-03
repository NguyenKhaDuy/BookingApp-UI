import { useState, useEffect, useContext, useRef } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';
import { UserContext } from '../../../Context/UserContext';
import { hasReply } from './feedbackUtils';

export default function useManageFeedback() {
    const { user } = useContext(UserContext);
    const { showToast } = useToast();

    const sendingRef = useRef(false);

    const [sending, setSending] = useState(false);
    const [requests, setRequests] = useState([]);
    const [selected, setSelected] = useState(null);
    const [reply, setReply] = useState('');
    const [loadingDetail, setLoadingDetail] = useState(false);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);

    // ==========================================
    // LẤY ID NGƯỜI DÙNG ĐANG ĐĂNG NHẬP
    // ==========================================

    const getUserId = () => {
        let stored = null;

        try {
            stored = JSON.parse(
                localStorage.getItem('user') || 'null'
            );
        } catch {}

        return (
            user?.id_user ||
            user?.idUser ||
            stored?.id_user ||
            stored?.idUser
        );
    };

    // ==========================================
    // LẤY DANH SÁCH FEEDBACK
    // ==========================================

    const loadData = async (pageIndex, signal) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/admin/feedback/', {
                params: {
                    pageNo: pageIndex + 1,
                },
                signal,
            });

            if (signal?.aborted) return;

            const json = res.data;

            setRequests(
                Array.isArray(json.data) ? json.data : []
            );

            setTotalPages(
                Math.max(1, Number(json.total_page) || 1)
            );

            setPage(
                Math.max(
                    0,
                    (Number(json.current_page) || pageIndex + 1) - 1
                )
            );
        } catch (error) {
            if (signal?.aborted || error.code === 'ERR_CANCELED') {
                return;
            }

            setRequests([]);

            showToast(
                error.response?.data?.message ||
                    error.message ||
                    'Không thể tải feedback',
                'error'
            );
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        const controller = new AbortController();

        loadData(page, controller.signal);

        return () => controller.abort();
    }, [page]);

    // ==========================================
    // LẤY CHI TIẾT FEEDBACK
    // ==========================================

    const openDetail = async (id_feedback) => {
        try {
            setSelected(null);
            setReply('');
            setLoadingDetail(true);
            setLoading(true);

            const res = await apiClient.get(
                `/admin/feedback/id=${encodeURIComponent(id_feedback)}`
            );

            const json = res.data;

            if (!json?.data) {
                throw new Error(
                    json?.message || 'Không thể tải feedback'
                );
            }

            setReply('');
            setSelected(json.data);
        } catch (error) {
            console.error('Lỗi lấy chi tiết feedback:', error);

            showToast(
                error.response?.data?.message ||
                    error.message ||
                    'Không thể tải chi tiết',
                'error'
            );
        } finally {
            setLoadingDetail(false);
            setLoading(false);
        }
    };

    // ==========================================
    // GỬI PHẢN HỒI FEEDBACK
    // ==========================================

    const handleReply = async () => {
        if (
            !selected ||
            sendingRef.current ||
            !reply.trim()
        ) {
            return;
        }

        // Kiểm tra feedback đã được phản hồi chưa
        if (hasReply(selected)) {
            showToast(
                'Feedback đã được phản hồi.',
                'error'
            );
            return;
        }

        const staffId = getUserId();

        if (!staffId) {
            showToast(
                'Không tìm thấy ID người dùng. Vui lòng đăng nhập lại.',
                'error'
            );
            return;
        }

        const feedbackId = selected.id_feedback;

        sendingRef.current = true;
        setSending(true);

        try {
            setLoading(true);

            const payload = {
                body: reply.trim(),
                id_feedback: String(feedbackId),
                staffId,
            };

            const res = await apiClient.post(
                '/admin/feedback/reply/',
                payload
            );

            const json = res.data;

            // Xử lý giao diện sau khi gửi thành công
            setReply('');

            showToast(
                json?.message || 'Gửi phản hồi thành công!',
                'success'
            );

            setSelected(null);

            await loadData(page);
        } catch (error) {
            console.error('Lỗi khi gửi reply:', error);

            // Feedback đã được nhân viên khác phản hồi
            if (error.response?.status === 409) {
                await openDetail(feedbackId);
                await loadData(page);
            }

            showToast(
                error.response?.data?.message ||
                    error.message ||
                    'Gửi phản hồi thất bại',
                'error'
            );
        } finally {
            setLoading(false);

            sendingRef.current = false;
            setSending(false);
        }
    };

    // ==========================================
    // RETURN
    // ==========================================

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