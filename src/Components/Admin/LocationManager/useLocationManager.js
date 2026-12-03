import { useState, useEffect } from 'react';
import apiClient from '../../../utils/apiClient';
import { useToast } from '../../../Context/ToastContext';

const PROVINCE_API = 'https://provinces.open-api.vn/api';

export default function useLocationManager() {
    const [locations, setLocations] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);

    const { showToast } = useToast();

    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const [form, setForm] = useState({
        province: '',
        district: '',
        ward: '',
    });

    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    // ==========================================
    // LẤY DANH SÁCH KHU VỰC
    // ==========================================

    const loadData = async (pageNo = 1) => {
        try {
            setLoading(true);

            const res = await apiClient.get('/admin/location/', {
                params: {
                    pageNo,
                },
            });

            const json = res.data;

            setLocations(json.data || []);
            setTotalPage(json.total_page || 1);
            setPage(json.current_page || 1);
        } catch (error) {
            console.error('Failed to load locations:', error);
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // API ĐỊA CHỈ BÊN NGOÀI
    // ==========================================

    const loadProvinces = async () => {
        try {
            const res = await fetch(`${PROVINCE_API}/p/`);

            if (!res.ok) {
                throw new Error('Không thể tải danh sách tỉnh thành');
            }

            const json = await res.json();
            const items = Array.isArray(json) ? json : [];

            setProvinces(items);

            return items;
        } catch (error) {
            console.error('Failed to load provinces:', error);

            setProvinces([]);

            return [];
        }
    };

    const loadDistricts = async (provinceCode) => {
        try {
            const res = await fetch(
                `${PROVINCE_API}/p/${provinceCode}?depth=2`
            );

            if (!res.ok) {
                throw new Error('Không thể tải danh sách quận huyện');
            }

            const json = await res.json();
            const items = json.districts || [];

            setDistricts(items);

            return items;
        } catch (error) {
            console.error('Failed to load districts:', error);

            setDistricts([]);

            return [];
        }
    };

    const loadWards = async (districtCode) => {
        try {
            const res = await fetch(
                `${PROVINCE_API}/d/${districtCode}?depth=2`
            );

            if (!res.ok) {
                throw new Error('Không thể tải danh sách phường xã');
            }

            const json = await res.json();
            const items = json.wards || [];

            setWards(items);

            return items;
        } catch (error) {
            console.error('Failed to load wards:', error);

            setWards([]);

            return [];
        }
    };

    // ==========================================
    // KHỞI TẠO DỮ LIỆU
    // ==========================================

    useEffect(() => {
        loadData(1);
        loadProvinces();
    }, []);

    // ==========================================
    // TÌM KIẾM KHU VỰC
    // ==========================================

    const keyword = search.trim().toLowerCase();

    const filtered = locations.filter(
        (item) =>
            (item.district || '').toLowerCase().includes(keyword) ||
            (item.ward || '').toLowerCase().includes(keyword) ||
            (item.conscious || '').toLowerCase().includes(keyword)
    );

    // ==========================================
    // MỞ MODAL THÊM / CẬP NHẬT
    // ==========================================

    const openModal = async (item = null) => {
        setEditing(item);
        setModalOpen(true);

        setDistricts([]);
        setWards([]);

        if (!item) {
            setForm({
                province: '',
                district: '',
                ward: '',
            });

            if (!provinces.length) {
                await loadProvinces();
            }

            return;
        }

        setForm({
            province: item.conscious || '',
            district: item.district || '',
            ward: item.ward || '',
        });

        // Sử dụng danh sách tỉnh hiện tại hoặc tải lại
        const provinceList = provinces.length
            ? provinces
            : await loadProvinces();

        const province = provinceList.find(
            (x) => x.name === item.conscious
        );

        if (!province) return;

        // Lấy danh sách quận huyện
        const districtList = await loadDistricts(province.code);

        const district = districtList.find(
            (x) => x.name === item.district
        );

        if (!district) return;

        // Lấy danh sách phường xã
        await loadWards(district.code);
    };

    // ==========================================
    // ĐÓNG MODAL
    // ==========================================

    const closeModal = () => {
        setModalOpen(false);
        setEditing(null);

        setForm({
            province: '',
            district: '',
            ward: '',
        });

        setDistricts([]);
        setWards([]);
    };

    // ==========================================
    // THAY ĐỔI TỈNH / THÀNH PHỐ
    // ==========================================

    const handleProvinceChange = async (event) => {
        const provinceName = event.target.value;

        setForm({
            province: provinceName,
            district: '',
            ward: '',
        });

        setDistricts([]);
        setWards([]);

        const province = provinces.find(
            (item) => item.name === provinceName
        );

        if (province) {
            await loadDistricts(province.code);
        }
    };

    // ==========================================
    // THAY ĐỔI QUẬN / HUYỆN
    // ==========================================

    const handleDistrictChange = async (event) => {
        const districtName = event.target.value;

        setForm((previous) => ({
            ...previous,
            district: districtName,
            ward: '',
        }));

        setWards([]);

        const district = districts.find(
            (item) => item.name === districtName
        );

        if (district) {
            await loadWards(district.code);
        }
    };

    // ==========================================
    // THÊM / CẬP NHẬT KHU VỰC
    // ==========================================

    const handleSave = async () => {
        if (loading) return;

        if (!form.province || !form.district || !form.ward) {
            showToast('Vui lòng nhập đủ thông tin!', 'error');
            return;
        }

        const payload = {
            id_location: editing ? editing.id_location : null,
            district: form.district,
            ward: form.ward,
            conscious: form.province,
        };

        try {
            setLoading(true);

            if (editing) {
                await apiClient.put('/admin/location/', payload);
            } else {
                await apiClient.post('/admin/location/', payload);
            }

            showToast(
                editing
                    ? 'Cập nhật thành công!'
                    : 'Thêm mới thành công!',
                'success'
            );

            closeModal();

            await loadData(page);
        } catch (error) {
            console.error('Save location error:', error);

            showToast(
                error.response?.data?.message || 'Thao tác thất bại!',
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // MỞ MODAL XÁC NHẬN XÓA
    // ==========================================

    const handleDelete = (id) => {
        setDeleteId(id);
        setConfirmOpen(true);
    };

    // ==========================================
    // XÁC NHẬN XÓA KHU VỰC
    // ==========================================

    const confirmDelete = async () => {
        if (loading || deleteId == null) return;

        try {
            setLoading(true);

            await apiClient.delete(
                `/admin/location/id-location=${encodeURIComponent(deleteId)}`
            );

            showToast('Xóa thành công!', 'success');

            // Quay về trang trước nếu xóa hết dữ liệu trang hiện tại
            const nextPage =
                locations.length === 1 && page > 1
                    ? page - 1
                    : page;

            await loadData(nextPage);
        } catch (error) {
            console.error('Delete location error:', error);

            showToast(
                error.response?.data?.message || 'Xóa thất bại!',
                'error'
            );
        } finally {
            setLoading(false);
            setConfirmOpen(false);
            setDeleteId(null);
        }
    };

    // ==========================================
    // RETURN
    // ==========================================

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