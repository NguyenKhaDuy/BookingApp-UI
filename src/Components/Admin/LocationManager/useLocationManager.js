import { useState, useEffect } from 'react';
import getCookie from '../../../utils/getToken';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';
export default function useLocationManager() {
    const [locations, setLocations] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ province: '', district: '', ward: '' });

    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const token = getCookie('token');

    const loadData = async (pageNo = 1) => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/location/?pageNo=${pageNo}`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });

            const json = await res.json();
            setLocations(json.data || []);
            setTotalPage(json.total_page || 1);
            setPage(json.current_page || 1);
        } catch (err) {
            console.error('Failed to load locations:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData(1);
        loadProvinces();
    }, []);

    // API PROVINCE MỚI
    const loadProvinces = async () => {
        try {
            const res = await fetch(`https://provinces.open-api.vn/api/p/`);
            const json = await res.json();
            setProvinces(json || []);
        } catch (err) {
            console.error('Failed to load provinces:', err);
        }
    };

    const loadDistricts = async (provinceCode) => {
        try {
            const res = await fetch(`https://provinces.open-api.vn/api/p/${provinceCode}?depth=2`);
            const json = await res.json();
            setDistricts(json.districts || []);
        } catch (err) {
            console.error('Failed to load districts:', err);
        }
    };

    const loadWards = async (districtCode) => {
        try {
            const res = await fetch(`https://provinces.open-api.vn/api/d/${districtCode}?depth=2`);
            const json = await res.json();
            setWards(json.wards || []);
        } catch (err) {
            console.error('Failed to load wards:', err);
        }
    };

    // FILTER FRONTEND
    const filtered = locations.filter(
        (x) =>
            x.district.toLowerCase().includes(search.toLowerCase()) ||
            x.ward.toLowerCase().includes(search.toLowerCase()) ||
            x.conscious.toLowerCase().includes(search.toLowerCase()),
    );

    // HANDLERS
    const openModal = async (item = null) => {
        setEditing(item);
        setModalOpen(true);

        loadProvinces();
        if (item) {
            setForm({
                province: item.conscious,
                district: item.district,
                ward: item.ward,
            });

            const p = provinces.find((x) => x.name === item.conscious);
            if (p) {
                const resD = await fetch(`https://provinces.open-api.vn/api/p/${p.code}?depth=2`);
                const jsonD = await resD.json();
                setDistricts(jsonD.districts || []);

                const d = (jsonD.districts || []).find((x) => x.name === item.district);
                if (d) {
                    const resW = await fetch(`https://provinces.open-api.vn/api/d/${d.code}?depth=2`);
                    const jsonW = await resW.json();
                    setWards(jsonW.wards || []);
                } else {
                    setWards([]);
                }
            } else {
                setDistricts([]);
                setWards([]);
            }
        } else {
            setForm({ province: '', district: '', ward: '' });
            setDistricts([]);
            setWards([]);
        }
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditing(null);
        setForm({ province: '', district: '', ward: '' });
        setDistricts([]);
        setWards([]);
    };

    const handleProvinceChange = async (e) => {
        const provinceName = e.target.value;
        setForm({ province: provinceName, district: '', ward: '' });
        setDistricts([]);
        setWards([]);

        const p = provinces.find((x) => x.name === provinceName);
        if (p) await loadDistricts(p.code);
    };

    const handleDistrictChange = async (e) => {
        const districtName = e.target.value;
        setForm({ ...form, district: districtName, ward: '' });
        setWards([]);

        const d = districts.find((x) => x.name === districtName);
        if (d) await loadWards(d.code);
    };

    const handleSave = async () => {
        if (!form.province || !form.district || !form.ward) {
            return showToast('Vui lòng nhập đủ thông tin!', 'error');
        }

        const payload = {
            id_location: editing ? editing.id_location : null,
            district: form.district,
            ward: form.ward,
            conscious: form.province,
        };

        try {
            setLoading(true);
            const method = editing ? 'PUT' : 'POST';
            const res = await fetch(`${API_BASE_URL}/admin/location/`, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(payload),
            });

            const json = await res.json();

            if (!res.ok) {
                console.error('Save failed:', json);
                showToast(json.message || 'Thao tác thất bại!', 'error');
                return;
            }

            setLoading(false);
            showToast(editing ? 'Cập nhật thành công!' : 'Thêm mới thành công!', 'success');
            closeModal();
            loadData(page);
        } catch (error) {
            console.error('Save location error:', error);
            showToast('Lỗi hệ thống!', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id) => {
        setDeleteId(id);
        setConfirmOpen(true);
    };

    const confirmDelete = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/location/id-location=${deleteId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: token ? `Bearer ${token}` : '',
                },
            });

            const json = await res.json();
            if (!res.ok) {
                showToast(json.message || 'Xóa thất bại!', 'error');
                setConfirmOpen(false);
                return;
            }

            showToast('Xóa thành công!', 'success');
            loadData(page);
        } catch (err) {
            console.error('Delete error:', err);
            showToast('Lỗi hệ thống!', 'error');
        } finally {
            setLoading(false);
            setConfirmOpen(false);
        }
    };
    return {
        locations,
        page,
        totalPage,
        search,
        setSearch,
        loading,
        modalOpen,
        editing,
        form,
        setForm,
        provinces,
        districts,
        wards,
        confirmOpen,
        setConfirmOpen,
        filtered,
        loadData,
        openModal,
        closeModal,
        handleProvinceChange,
        handleDistrictChange,
        handleSave,
        handleDelete,
        confirmDelete,
    };
}
