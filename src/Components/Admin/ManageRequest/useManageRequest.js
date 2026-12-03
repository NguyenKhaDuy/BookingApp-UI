import { useEffect, useState } from 'react';
import getCookie from '../../../utils/getToken';
import { API_BASE_URL } from '../../../utils/api.js';
export default function useManageRequest() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState(null);

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const [open, setOpen] = useState(false);
    const [detail, setDetail] = useState(null);

    const token = getCookie('token');

    // Fetch API
    const loadData = async (p) => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/request/?pageNo=${p + 1}`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });
            const json = await res.json();
            console.log(json.data);
            setRequests(json.data || []);
            setTotalPages(json.total_page || 0);
            setLoading(false);
        } catch (err) {
            console.log(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(page);
    }, [page]);

    const filteredRequests = requests.filter((r) => {
        let ok = true;

        if (search.trim() !== '') {
            ok =
                ok &&
                (r.customer?.full_name?.toLowerCase().includes(search.toLowerCase()) ||
                    r.id_request?.toString().includes(search));
        }
        if (statusFilter.trim() !== '') {
            ok = ok && r.status_code === statusFilter;
        }
        return ok;
    });
    return {
        requests,
        loading,
        preview,
        setPreview,
        page,
        setPage,
        totalPages,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        open,
        setOpen,
        detail,
        setDetail,
        filteredRequests,
    };
}
