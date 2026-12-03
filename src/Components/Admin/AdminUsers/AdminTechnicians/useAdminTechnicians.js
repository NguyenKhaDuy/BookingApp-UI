import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { Users, UserCheck, UserX, Lock } from 'lucide-react';
import { accountOf } from './technicianUtils.js';
import getCookie from '../../../../utils/getToken';
import { API_BASE_URL } from '../../../../utils/api.js';
import { useToast } from '../../../../Context/ToastContext.jsx';
export default function useAdminTechnicians() {
    const [staffId, setStaffId] = useState('');
    const getStaffId = () => {
        try {
            const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
            return String(storedUser?.id_user || storedUser?.idUser || '').trim();
        } catch {
            return '';
        }
    };
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [technicians, setTechnicians] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showDetail, setShowDetail] = useState(false);
    const [detailData, setDetailData] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);
    const [detailError, setDetailError] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [technicianDelete, setTechnicianDelete] = useState(null);
    const { showToast } = useToast();
    const token = getCookie('token');
    const [accountStatuses, setAccountStatuses] = useState([]);
    const [statusTarget, setStatusTarget] = useState(null);
    const [newStatus, setNewStatus] = useState('');
    const [savingStatus, setSavingStatus] = useState(false);
    const [statusError, setStatusError] = useState('');
    const [loadingStatuses, setLoadingStatuses] = useState(false);

    const loadAccountStatuses = useCallback(
        async (signal) => {
            setLoadingStatuses(true);
            setStatusError('');
            try {
                const res = await axios.get(`${API_BASE_URL}/admin/status/account`, {
                    headers: { Authorization: `Bearer ${token}` },
                    signal,
                });
                if (signal?.aborted) return;
                if (!Array.isArray(res.data) || !res.data.length) throw new Error('Không có trạng thái tài khoản');
                setAccountStatuses(res.data.filter((code) => typeof code === 'string'));
            } catch (err) {
                if (!signal?.aborted) {
                    setAccountStatuses([]);
                    setStatusError(err.response?.data?.message || err.message || 'Không tải được trạng thái');
                }
            } finally {
                if (!signal?.aborted) setLoadingStatuses(false);
            }
        },
        [token],
    );

    useEffect(() => {
        const controller = new AbortController();
        loadAccountStatuses(controller.signal);
        return () => controller.abort();
    }, [loadAccountStatuses]);

    const openStatusModal = (item) => {
        setStatusTarget(item);
        setNewStatus(accountOf(item));
        loadAccountStatuses();
    };

    const fetchTechnicians = useCallback(
        async (page = 1) => {
            try {
                setLoading(true);
                const res = await axios.get(`${API_BASE_URL}/all/technician/?pageNo=${page}`);
                setTechnicians(Array.isArray(res.data?.data) ? res.data.data : []);
                setTotalPages(Math.max(1, Number(res.data?.total_page) || 1));
            } catch (err) {
                console.error('Lỗi lấy danh sách thợ:', err);
                showToast(err.response?.data?.message || 'Không tải được danh sách kỹ thuật viên', 'error');
            } finally {
                setLoading(false);
            }
        },
        [showToast],
    );

    useEffect(() => {
        fetchTechnicians(currentPage);
    }, [currentPage, fetchTechnicians]);

    const openDetail = async (item) => {
        setShowDetail(true);
        setDetailData(null);
        setDetailError('');
        setLoadingDetail(true);
        try {
            const res = await axios.get(`${API_BASE_URL}/detail-technician/id=${encodeURIComponent(item.id_user)}`, {
                headers: token ? { Authorization: `Bearer ${token}` } : {},
            });
            if (!res.data?.data) throw new Error('API không trả về dữ liệu chi tiết');
            setDetailData({ ...item, ...res.data.data });
        } catch (err) {
            console.error('Lỗi chi tiết kỹ thuật viên:', err);
            setDetailError(err.response?.data?.message || err.message || 'Không tải được chi tiết');
        } finally {
            setLoadingDetail(false);
        }
    };

    const deleteTechnician = async () => {
        if (!technicianDelete) return;
        try {
            setLoading(true);
            const res = await axios.delete(
                `${API_BASE_URL}/admin/technician/id=${encodeURIComponent(technicianDelete.id_user)}`,
                { headers: token ? { Authorization: `Bearer ${token}` } : {} },
            );
            showToast(res.data?.message || 'Xóa kỹ thuật viên thành công', 'success');
            setShowDeleteModal(false);
            setTechnicianDelete(null);
            if (technicians.length === 1 && currentPage > 1) setCurrentPage((p) => p - 1);
            else await fetchTechnicians(currentPage);
        } catch (err) {
            showToast(err.response?.data?.message || 'Không thể xóa kỹ thuật viên', 'error');
        } finally {
            setLoading(false);
        }
    };

    const updateLevel = async () => {
        try {
            setLoading(true);
            const res = await axios.put(
                `${API_BASE_URL}/admin/level`,
                {},
                { headers: token ? { Authorization: `Bearer ${token}` } : {} },
            );
            showToast(res.data?.message || 'Cập nhật cấp độ thành công', 'success');
            await fetchTechnicians(currentPage);
        } catch (err) {
            showToast(err.response?.data?.message || 'Không cập nhật được cấp độ', 'error');
        } finally {
            setLoading(false);
        }
    };

    const saveAccountStatus = async () => {
        if (
            savingStatus ||
            !statusTarget?.id_user ||
            !accountStatuses.includes(newStatus) ||
            newStatus === accountOf(statusTarget)
        )
            return;
        setSavingStatus(true);
        setStatusError('');
        try {
            const res = await axios.put(
                `${API_BASE_URL}/admin/status/account`,
                {
                    idUser: statusTarget.id_user,
                    statusAccount: newStatus,
                },
                { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } },
            );
            const update = (item) =>
                item?.id_user === statusTarget.id_user
                    ? { ...item, statusAccount: newStatus, status_account: newStatus }
                    : item;
            setTechnicians((items) => items.map(update));
            setDetailData(update);
            setStatusTarget(null);
            showToast(res.data?.message || 'Cập nhật trạng thái tài khoản thành công', 'success');
            await fetchTechnicians(currentPage);
        } catch (err) {
            setStatusError(err.response?.data?.message || 'Không thể cập nhật trạng thái tài khoản');
        } finally {
            setSavingStatus(false);
        }
    };

    const filtered = technicians.filter(
        (t) =>
            [t.id_user, t.full_name, t.email, t.phone_number, t.staffName, t.staffId].some((v) =>
                String(v || '')
                    .toLowerCase()
                    .includes(query.trim().toLowerCase()),
            ) &&
            (statusFilter === 'ALL' || accountOf(t) === statusFilter),
    );
    const stats = [
        ['Kỹ thuật viên trên trang', technicians.length, Users, 'bg-blue-50 text-blue-600'],
        [
            'Đang hoạt động',
            technicians.filter((t) => accountOf(t) === 'ACTIVE').length,
            UserCheck,
            'bg-emerald-50 text-emerald-600',
        ],
        [
            'Không hoạt động',
            technicians.filter((t) => accountOf(t) === 'INACTIVE').length,
            UserX,
            'bg-slate-100 text-slate-600',
        ],
        [
            'Khóa / Tạm dừng',
            technicians.filter((t) => ['LOCKED', 'SUSPENDED'].includes(accountOf(t))).length,
            Lock,
            'bg-red-50 text-red-600',
        ],
    ];
    const pages = [...new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages])]
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);
    return {
        staffId,
        setStaffId,
        getStaffId,
        query,
        setQuery,
        statusFilter,
        setStatusFilter,
        technicians,
        currentPage,
        setCurrentPage,
        totalPages,
        loading,
        showDetail,
        setShowDetail,
        detailData,
        loadingDetail,
        detailError,
        showAddModal,
        setShowAddModal,
        showDeleteModal,
        setShowDeleteModal,
        technicianDelete,
        setTechnicianDelete,
        showToast,
        accountStatuses,
        statusTarget,
        setStatusTarget,
        newStatus,
        setNewStatus,
        savingStatus,
        statusError,
        loadingStatuses,
        loadAccountStatuses,
        openStatusModal,
        fetchTechnicians,
        openDetail,
        deleteTechnician,
        updateLevel,
        saveAccountStatus,
        filtered,
        stats,
        pages,
    };
}
