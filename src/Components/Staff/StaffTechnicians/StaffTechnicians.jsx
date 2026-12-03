import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import {
    Eye,
    Plus,
    X,
    Trash2,
    RefreshCw,
    Wallet,
    Star,
    MapPin,
    CalendarDays,
    Wrench,
    UserRound,
    ShieldCheck,
    Search,
    Users,
    UserCheck,
    UserX,
    Lock,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import getCookie from '../../../utils/getToken.js';
import avatarDefault from '../../../assets/default-avatar.jpg';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import { API_BASE_URL } from '../../../utils/api.js';
import AddTechnicianModal from '../../Admin/AddTechnicianModal/AddTechnicianModal.jsx';
import { useToast } from '../../../Context/ToastContext.jsx';

const money = (value) => (value == null ? 'Chưa có dữ liệu' : `${Number(value).toLocaleString('vi-VN')} ₫`);
const display = (value) => (value === null || value === undefined || value === '' ? 'Chưa cập nhật' : String(value));
const imageSrc = (value) =>
    !value ? avatarDefault : value.startsWith('data:image') ? value : `data:image/jpeg;base64,${value}`;
const statusText = (value) =>
    ({
        ONLINE: 'Đang trực tuyến',
        OFFLINE: 'Ngoại tuyến',
        ACTIVE: 'Đang hoạt động',
        INACTIVE: 'Ngừng hoạt động',
        BUSY: 'Đang bận',
        AVAILABLE: 'Sẵn sàng',
    })[String(value || '').toUpperCase()] || display(value);
const statusStyle = (value) =>
    ['ONLINE', 'ACTIVE', 'AVAILABLE'].includes(String(value || '').toUpperCase())
        ? 'bg-green-100 text-green-700'
        : ['OFFLINE', 'INACTIVE'].includes(String(value || '').toUpperCase())
          ? 'bg-gray-100 text-gray-600'
          : 'bg-amber-100 text-amber-700';

const ACCOUNT = {
    ACTIVE: ['Đang hoạt động', 'bg-emerald-50 text-emerald-700'],
    INACTIVE: ['Không hoạt động', 'bg-slate-100 text-slate-600'],
    LOCKED: ['Bị khóa', 'bg-red-50 text-red-700'],
    SUSPENDED: ['Tạm dừng', 'bg-amber-50 text-amber-700'],
};
const accountOf = (t) => String(t?.statusAccount ?? t?.status_account ?? '').toUpperCase();
function AccountBadge({ value }) {
    const [label, style] = ACCOUNT[value] || ['Chưa xác định', 'bg-slate-100 text-slate-500'];
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold ${style}`}>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
            {label}
        </span>
    );
}

function Info({ label, value }) {
    return (
        <div className="min-w-0 rounded-lg bg-gray-50 p-3">
            <div className="mb-1 text-xs text-gray-500">{label}</div>
            <div className="break-words font-medium text-gray-800">{display(value)}</div>
        </div>
    );
}
function Section({ title, icon: Icon, children }) {
    return (
        <section className="mt-5">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                <Icon size={18} className="text-orange-500" />
                {title}
            </h3>
            {children}
        </section>
    );
}
function TechnicianDetail({ data }) {
    const services = Array.isArray(data.technicianServiceDTOS) ? data.technicianServiceDTOS : [];
    const skills = Array.isArray(data.nameSkillTechnician) ? data.nameSkillTechnician : [];
    const locations = Array.isArray(data.locationTechnicianDTOS) ? data.locationTechnicianDTOS : [];
    const schedules = Array.isArray(data.technicianScheduleDTOS) ? data.technicianScheduleDTOS : [];
    const ratings = Array.isArray(data.ratingDTOS) ? data.ratingDTOS : [];
    const wallet = data.technicianWalletDTO;
    const banks = wallet?.linkBankAccountDTOS || [];
    return (
        <>
            <div className="flex items-center gap-4 border-b pb-5">
                <img
                    src={imageSrc(data.avatarBase64)}
                    alt="Ảnh kỹ thuật viên"
                    className="h-20 w-20 rounded-full border object-cover"
                />
                <div className="min-w-0 flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{display(data.full_name)}</h2>
                    <p className="break-all text-sm text-gray-600">{display(data.email)}</p>
                    <p className="text-sm text-gray-600">{display(data.phone_number)}</p>
                    <span
                        className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(data.status_technician)}`}
                    >
                        {statusText(data.status_technician)}
                    </span>
                    <div className="mt-2">
                        <AccountBadge value={accountOf(data)} />
                    </div>
                </div>
            </div>
            <Section title="Thông tin kỹ thuật viên" icon={UserRound}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Info label="Mã kỹ thuật viên" value={data.id_user} />
                    <Info label="Giới tính" value={data.gender} />
                    <Info label="Ngày sinh" value={data.dob} />
                    <Info label="Địa chỉ" value={data.address} />
                    <Info label="Khu vực làm việc" value={data.working_area} />
                    <Info
                        label="Kinh nghiệm"
                        value={data.experience_year == null ? null : `${data.experience_year} năm`}
                    />
                    <Info label="Cấp độ" value={data.level} />
                    <Info label="Hiệu suất" value={data.efficiency == null ? null : `${data.efficiency}%`} />
                    <Info label="Đánh giá tổng" value={data.total_star == null ? null : `${data.total_star} sao`} />
                    <Info label="Trạng thái làm việc" value={statusText(data.status_technician)} />
                    <Info label="Trạng thái tài khoản" value={ACCOUNT[accountOf(data)]?.[0] || 'Chưa xác định'} />
                    <Info label="Ngày tạo" value={data.created_at} />
                    <Info label="Cập nhật gần nhất" value={data.updated_at} />
                </div>
            </Section>
            <Section title="Nhân viên đã thêm kỹ thuật viên" icon={UserRound}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Info label="Tên nhân viên" value={data.staffName || 'Chưa có thông tin'} />
                    <Info label="ID nhân viên" value={data.staffId || 'Chưa có thông tin'} />
                </div>
            </Section>
            <Section title="Công nợ và ví KingTech Pay" icon={Wallet}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                        <div className="text-sm text-orange-700">Công nợ kỹ thuật viên</div>
                        <div className="mt-1 text-xl font-bold text-orange-700">{money(data.technician_debt)}</div>
                    </div>
                    <div className="rounded-xl border bg-gray-50 p-4">
                        <div className="text-sm text-gray-600">Số dư ví</div>
                        <div className="mt-1 text-xl font-bold text-gray-800">
                            {wallet ? money(wallet.balance) : 'Chưa có thông tin ví'}
                        </div>
                    </div>
                </div>
                {wallet && (
                    <div className="mt-3 space-y-2 rounded-xl border p-4 text-sm">
                        <p>
                            <b>Mã ví:</b> <span className="break-all">{display(wallet.idWallet)}</span>
                        </p>
                        <p>
                            <b>Chủ ví:</b> {display(wallet.technician_name)}
                        </p>
                        <p>
                            <b>Ngân hàng liên kết:</b>
                        </p>
                        {banks.length ? (
                            banks.map((bank, i) => (
                                <div key={i} className="rounded bg-gray-50 p-2">
                                    {display(bank.bank_name || bank.bank_code)} —{' '}
                                    {display(bank.account_no || bank.account_number)}
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">Chưa liên kết ngân hàng</p>
                        )}
                    </div>
                )}
            </Section>
            <Section title="Dịch vụ nhận sửa chữa" icon={Wrench}>
                {services.length ? (
                    <div className="flex flex-wrap gap-2">
                        {services.map((s, i) => (
                            <span
                                key={s.id_service || i}
                                className="rounded-lg bg-orange-50 px-3 py-2 text-sm text-orange-700"
                            >
                                {display(s.name_service)}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa đăng ký dịch vụ</p>
                )}
            </Section>
            <Section title="Kỹ năng" icon={ShieldCheck}>
                {skills.length ? (
                    <div className="flex flex-wrap gap-2">
                        {skills.map((s, i) => (
                            <span key={i} className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700">
                                {typeof s === 'string' ? s : display(s.name_skill || s.name)}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa có kỹ năng</p>
                )}
            </Section>
            <Section title={`Địa bàn hoạt động (${locations.length})`} icon={MapPin}>
                {locations.length ? (
                    <div className="grid max-h-44 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2">
                        {locations.map((loc, i) => (
                            <div key={i} className="rounded-lg border p-3 text-sm text-gray-700">
                                {[loc.ward, loc.district, loc.conscious].filter(Boolean).join(', ') || 'Chưa cập nhật'}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa đăng ký địa bàn</p>
                )}
            </Section>
            <Section title={`Lịch làm việc (${schedules.length})`} icon={CalendarDays}>
                {schedules.length ? (
                    <div className="max-h-56 space-y-2 overflow-y-auto">
                        {schedules.map((s, i) => (
                            <div
                                key={s.idSchedule || i}
                                className="flex justify-between gap-3 rounded-lg border p-3 text-sm"
                            >
                                <div>
                                    <div className="font-semibold">{display(s.date)}</div>
                                    <div className="mt-1 text-gray-500">
                                        {display(s.time_start)} – {display(s.time_end)}
                                    </div>
                                </div>
                                <span
                                    className={`shrink-0 self-start rounded-full px-2 py-1 text-xs ${statusStyle(s.status_code)}`}
                                >
                                    {statusText(s.status_code)}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa có lịch làm việc</p>
                )}
            </Section>
            <Section title={`Đánh giá khách hàng (${ratings.length})`} icon={Star}>
                {ratings.length ? (
                    <div className="max-h-64 space-y-3 overflow-y-auto">
                        {ratings.map((r, i) => (
                            <div key={r.id_rating || i} className="flex gap-3 rounded-lg border p-3">
                                <img
                                    src={imageSrc(r.avatarBase64)}
                                    alt="Người đánh giá"
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                                <div className="min-w-0">
                                    <div className="font-medium">{display(r.full_name || r.customer_name)}</div>
                                    <div className="text-yellow-500">
                                        {'★'.repeat(Math.max(0, Math.min(5, Number(r.stars) || 0)))}{' '}
                                        <span className="text-xs text-gray-500">({display(r.stars)}/5)</span>
                                    </div>
                                    <p className="text-sm text-gray-700">{display(r.comment)}</p>
                                    <p className="mt-1 text-xs text-gray-400">{display(r.created_at)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">Chưa có đánh giá</p>
                )}
            </Section>
        </>
    );
}

export default function StaffTechnicians() {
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
    const [technicianDelete, setTechnicianDelete] = useState(null);
    const { showToast } = useToast();
    const token = getCookie('token');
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
    return (
        <div className="w-full min-w-0 max-w-full bg-slate-50 p-3 md:p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Quản lý kỹ thuật viên</h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Quản lý hồ sơ, tài khoản và hoạt động của kỹ thuật viên KingTech.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={updateLevel}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-3 py-2 text-sm font-semibold text-orange-600 hover:bg-orange-50 disabled:opacity-50"
                    >
                        <RefreshCw size={16} /> Cập nhật cấp độ
                    </button>
                    <button
                        onClick={() => {
                            const currentStaffId = getStaffId();
                            if (!currentStaffId) {
                                showToast('Không tìm thấy ID người đăng nhập. Vui lòng đăng nhập lại.', 'error');
                                return;
                            }
                            setStaffId(currentStaffId);
                            setShowAddModal(true);
                        }}
                        className="flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                    >
                        <Plus size={17} /> Thêm kỹ thuật viên
                    </button>
                </div>
            </div>
            <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
                {stats.map(([label, value, Icon, style]) => (
                    <div key={label} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                                <p className="text-xs text-slate-500">{label}</p>
                                <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
                            </div>
                            <div className={`shrink-0 rounded-lg p-2 ${style}`}>
                                <Icon size={20} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-4">
                    <h2 className="font-bold text-slate-800">Danh sách kỹ thuật viên</h2>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        <div className="relative min-w-0 flex-1 basis-48">
                            <Search size={17} className="absolute left-3 top-3 text-slate-400" />
                            <input
                                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-orange-400"
                                placeholder="Tìm thợ, email, SĐT, nhân viên..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>
                        <select
                            aria-label="Lọc trạng thái tài khoản"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="max-w-full rounded-lg border border-slate-200 bg-white p-2.5 text-sm"
                        >
                            <option value="ALL">Tất cả tài khoản</option>
                            {Object.keys(ACCOUNT).map((code) => (
                                <option key={code} value={code}>
                                    {ACCOUNT[code]?.[0] || code}
                                </option>
                            ))}
                        </select>
                        <button
                            disabled={loading}
                            onClick={() => fetchTechnicians(currentPage)}
                            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        >
                            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Làm mới
                        </button>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">Tìm kiếm, lọc và thống kê trên trang hiện tại.</p>
                </div>
                <div className="w-full min-w-0 overflow-x-auto">
                    <table className="w-full min-w-[860px] table-fixed text-left text-sm">
                        <thead className="bg-slate-50 text-xs text-slate-600">
                            <tr>
                                <th className="w-[22%] p-3">Kỹ thuật viên</th>
                                <th className="w-[20%] p-3">Liên hệ</th>
                                <th className="w-[14%] p-3">Trạng thái làm việc</th>
                                <th className="w-[14%] p-3">Tài khoản</th>
                                <th className="w-[18%] p-3">Nhân viên thêm</th>
                                <th className="w-[12%] p-2 text-center">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filtered.map((t) => (
                                <tr key={t.id_user} className="hover:bg-orange-50/30">
                                    <td className="p-3">
                                        <div className="flex items-center gap-2">
                                            <img
                                                src={imageSrc(t.avatarBase64)}
                                                onError={(e) => {
                                                    if (e.currentTarget.src !== avatarDefault)
                                                        e.currentTarget.src = avatarDefault;
                                                }}
                                                alt="Avatar"
                                                className="h-10 w-10 shrink-0 rounded-full object-cover"
                                            />
                                            <div className="min-w-0">
                                                <p className="break-words font-semibold text-slate-800">
                                                    {display(t.full_name)}
                                                </p>
                                                <p title={t.id_user} className="truncate text-xs text-slate-400">
                                                    {t.id_user}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3">
                                        <p className="break-all text-slate-700">{display(t.email)}</p>
                                        <p className="mt-1 break-words text-xs text-slate-500">
                                            {display(t.phone_number)}
                                        </p>
                                    </td>
                                    <td className="p-3">
                                        <span
                                            className={`inline-block max-w-full break-words rounded-lg px-2 py-1 text-xs ${statusStyle(t.status_technician)}`}
                                        >
                                            {statusText(t.status_technician)}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <AccountBadge value={accountOf(t)} />
                                    </td>
                                    <td className="min-w-0 p-3">
                                        <p className="break-words font-medium text-slate-800">
                                            {t.staffName || 'Chưa có thông tin'}
                                        </p>
                                        <p title={t.staffId || ''} className="mt-1 truncate text-xs text-slate-500">
                                            {t.staffId ? `ID: ${t.staffId}` : '—'}
                                        </p>
                                    </td>
                                    <td className="p-2">
                                        <div className="flex flex-wrap justify-center gap-1">
                                            <button
                                                title="Xem chi tiết"
                                                aria-label="Xem chi tiết"
                                                onClick={() => openDetail(t)}
                                                className="rounded-lg bg-orange-50 p-1.5 text-orange-600 hover:bg-orange-100"
                                            >
                                                <Eye size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {!filtered.length && (
                                <tr>
                                    <td colSpan={6} className="p-10 text-center text-slate-500">
                                        {loading ? 'Đang tải...' : 'Không có kỹ thuật viên phù hợp'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 p-3">
                    <p className="text-xs text-slate-500">
                        Hiển thị {filtered.length} kỹ thuật viên · Trang {currentPage}/{totalPages}
                    </p>
                    <div className="flex flex-wrap items-center gap-1">
                        <button
                            aria-label="Trang trước"
                            disabled={loading || currentPage <= 1}
                            onClick={() => setCurrentPage((p) => p - 1)}
                            className="rounded-lg border p-2 disabled:opacity-40"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        {pages.map((p, i) => (
                            <React.Fragment key={p}>
                                {i > 0 && p - pages[i - 1] > 1 && <span>…</span>}
                                <button
                                    disabled={loading}
                                    onClick={() => setCurrentPage(p)}
                                    className={`rounded-lg border px-3 py-1.5 text-sm ${p === currentPage ? 'bg-orange-600 text-white' : 'bg-white text-slate-600'}`}
                                >
                                    {p}
                                </button>
                            </React.Fragment>
                        ))}
                        <button
                            aria-label="Trang sau"
                            disabled={loading || currentPage >= totalPages}
                            onClick={() => setCurrentPage((p) => p + 1)}
                            className="rounded-lg border p-2 disabled:opacity-40"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
            <LoadingOverlay show={loading} />
            {showDetail && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3"
                    onClick={() => setShowDetail(false)}
                >
                    <div
                        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto overflow-x-hidden rounded-2xl bg-white p-4 shadow-2xl sm:p-5"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="sticky top-0 z-10 mb-4 flex items-center justify-between border-b bg-white pb-3">
                            <h2 className="text-lg font-bold text-gray-800">Chi tiết kỹ thuật viên</h2>
                            <button
                                onClick={() => setShowDetail(false)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                aria-label="Đóng"
                            >
                                <X size={22} />
                            </button>
                        </div>
                        {loadingDetail ? (
                            <div className="py-20 text-center text-gray-500">Đang tải thông tin...</div>
                        ) : detailError ? (
                            <div className="py-12 text-center text-red-600">{detailError}</div>
                        ) : detailData ? (
                            <TechnicianDetail data={detailData} />
                        ) : (
                            <div className="py-12 text-center text-gray-500">Không có dữ liệu</div>
                        )}
                    </div>
                </div>
            )}
            <AddTechnicianModal
                staffId={staffId}
                show={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSuccess={() => {
                    setShowAddModal(false);
                    fetchTechnicians(currentPage);
                }}
            />
        </div>
    );
}
