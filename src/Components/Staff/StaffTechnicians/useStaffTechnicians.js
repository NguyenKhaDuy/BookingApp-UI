import { useState, useEffect, useCallback } from 'react';
import { Users, UserCheck, UserX, Lock } from 'lucide-react';
import { useToast } from '../../../Context/ToastContext.jsx';
import apiClient from '../../../utils/apiClient';
import { accountOf } from './technicianUtils';
export default function useStaffTechnicians() {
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
    const { showToast } = useToast();
    const fetchTechnicians = useCallback(
        async (page = 1) => {
            try {
                setLoading(true);
                const res = await apiClient.get(`/all/technician/?pageNo=${page}`);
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
            const res = await apiClient.get(`/detail-technician/id=${encodeURIComponent(item.id_user)}`);
            if (!res.data?.data) throw new Error('API không trả về dữ liệu chi tiết');
            setDetailData({ ...item, ...res.data.data });
        } catch (err) {
            console.error('Lỗi chi tiết kỹ thuật viên:', err);
            setDetailError(err.response?.data?.message || err.message || 'Không tải được chi tiết');
        } finally {
            setLoadingDetail(false);
        }
    };

    const updateLevel = async () => {
        try {
            setLoading(true);
            const res = await apiClient.put('/admin/level', {});
            showToast(res.data?.message || 'Cập nhật cấp độ thành công', 'success');
            await fetchTechnicians(currentPage);
        } catch (err) {
            showToast(err.response?.data?.message || 'Không cập nhật được cấp độ', 'error');
        } finally {
            setLoading(false);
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
    const openAdd = () => {
        const currentStaffId = getStaffId();
        if (!currentStaffId) {
            showToast('Không tìm thấy ID người đăng nhập. Vui lòng đăng nhập lại.', 'error');
            return;
        }
        setStaffId(currentStaffId);
        setShowAddModal(true);
    };
    return {
        staffId,
        query,
        setQuery,
        statusFilter,
        setStatusFilter,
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
        fetchTechnicians,
        openDetail,
        updateLevel,
        filtered,
        stats,
        pages,
        openAdd,
    };
}
