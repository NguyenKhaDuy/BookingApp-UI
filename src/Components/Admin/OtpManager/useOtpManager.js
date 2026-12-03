import { useEffect, useState } from 'react';
import axios from 'axios';
import getCookie from '../../../utils/getToken.js';
import { useToast } from '../../../Context/ToastContext.jsx';
import { API_BASE_URL } from '../../../utils/api.js';
export default function useOtpManager() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const token = getCookie('token');
    const { showToast } = useToast();

    const [selectedKeys, setSelectedKeys] = useState([]);
    const selectedRows = list.filter((item) => selectedKeys.includes(item.rowKey));
    const selectedIds = selectedRows.map((item) => item.otpId);
    const canDelete = selectedIds.length > 0 && selectedRows.every((item) => item.canDelete);
    const [confirmDelete, setConfirmDelete] = useState(false);

    useEffect(() => {
        fetchRealOtp(page);
    }, [page]);

    const fetchRealOtp = async (pageIndex = 0) => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_BASE_URL}/admin/otp-verification/`, {
                params: { pageNo: pageIndex + 1 },
                headers: { Authorization: token ? `Bearer ${token}` : '' },
                withCredentials: true,
            });

            const json = res.data;

            console.log(json);

            const rows = (Array.isArray(json.data) ? json.data : []).map((item, index) => ({
                ...item,
                rowKey: `${pageIndex}:${index}`,
                otpId: item.id_otp,
            }));
            const counts = new Map();
            const validId = (id) =>
                (typeof id === 'string' && id.trim() !== '') || (typeof id === 'number' && Number.isSafeInteger(id));
            rows.forEach(({ otpId }) => {
                if (validId(otpId)) counts.set(String(otpId), (counts.get(String(otpId)) || 0) + 1);
            });
            setList(
                rows.map((item) => ({
                    ...item,
                    canDelete: validId(item.otpId) && counts.get(String(item.otpId)) === 1,
                })),
            );
            setTotalPages(json.total_page || 0);
            setSelectedKeys([]);
        } catch (err) {
            console.error('FETCH OTP ERROR:', err);
            showToast('Lỗi tải dữ liệu', 'error');
        } finally {
            setLoading(false);
        }
    };

    const toggleSelectOne = (key) => {
        setSelectedKeys((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]));
    };

    const toggleSelectAll = () => {
        const keys = list.map((item) => item.rowKey);
        setSelectedKeys((prev) => (keys.every((key) => prev.includes(key)) ? [] : keys));
    };

    const clearSelection = () => setSelectedKeys([]);

    const confirmDeleteAction = async () => {
        if (loading || !canDelete) return;
        try {
            setLoading(true);

            await axios.delete(`${API_BASE_URL}/admin/otp-verification/`, {
                data: { id: selectedIds },
                headers: {
                    Authorization: token ? `Bearer ${token}` : '',
                    'Content-Type': 'application/json',
                },
                withCredentials: true,
            });

            setConfirmDelete(false);

            // reload lại page hiện tại
            await fetchRealOtp(page);

            showToast('Xóa thành công', 'success');
        } catch (err) {
            console.error('DELETE OTP ERROR:', err);
            showToast('Xóa không thành công', 'error');
        } finally {
            setLoading(false);
        }
    };
    return {
        list,
        loading,
        page,
        setPage,
        totalPages,
        selectedIds,
        selectedKeys,
        canDelete,
        clearSelection,
        confirmDelete,
        setConfirmDelete,
        toggleSelectOne,
        toggleSelectAll,
        confirmDeleteAction,
    };
}
