import { useEffect, useState, useContext } from 'react';
import { X, Plus, Edit3, ChevronLeft, ChevronRight, Send, Bell, Eye } from 'lucide-react';
import getCookie from '../../../utils/getToken';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import { useToast } from '../../../Context/ToastContext';
import { API_BASE_URL } from '../../../utils/api.js';

import { UserContext } from '../../../Context/UserContext';

export default function NotificationManager() {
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

    const token = getCookie('token');

    const loadTypes = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/admin/notification-type/select/`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });
            const json = await res.json();
            setTypes(json.data || []);
        } catch (err) {
            console.error('Load type error:', err);
        }
    };

    const loadData = async (pageIndex = 0) => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/notifications/?pageNo=${pageIndex + 1}`, {
                headers: { Authorization: token ? `Bearer ${token}` : '' },
            });

            const json = await res.json();
            if (!res.ok) return console.error('Load error:', json);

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
        const url = `${API_BASE_URL}/admin/notification/`;

        const body = {
            id_notify: editing?.id_notify || null,
            title: form.title,
            message: form.message,
            id_type: String(form.id_type),
            idStaff: String(staffId),
        };

        try {
            setLoading(true);
            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(body),
            });

            const json = await res.json();
            if (!res.ok) {
                throw new Error(json.message || 'Lưu không thành công!');
            }

            loadData(page);
            setModalOpen(false);
            setEditing(null);
            showToast('Lưu thành công!', 'success');
        } catch (err) {
            showToast(err.message || 'Lưu không thành công!', 'error');
        } finally {
            setLoading(false);
        }
    };

    const renderType = (t) => {
        if (!t) {
            return <span className="rounded bg-gray-200 px-2 py-0.5 text-xs text-gray-600">UNDEFINED</span>;
        }

        const typeStr = typeof t === 'object' ? t.type : t;

        return (
            <span
                className={`rounded px-2 py-0.5 text-xs ${
                    typeStr === 'INFO'
                        ? 'bg-blue-100 text-blue-700'
                        : typeStr === 'WARNING'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                } `}
            >
                {typeStr}
            </span>
        );
    };

    // GỬI THÔNG BÁO

    const sendToAll = async () => {
        const body = {
            id_notification: form.id_notifi,
            dateTime: null,
            emailUser: [],
        };

        try {
            setLoading(true);
            const res = await fetch(`${API_BASE_URL}/admin/notification/send/all/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(body),
            });

            const json = await res.json();
            if (!res.ok) throw new Error(json.message);
            showToast('Đã gửi thông báo cho toàn bộ người dùng!', 'success');
        } catch (err) {
            console.error(err);
            showToast('Gửi thông báo thất bại!', 'error');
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
            const res = await fetch(`${API_BASE_URL}/admin/notification/send/user/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify(body),
            });

            const json = await res.json();
            if (!res.ok) throw new Error(json.message);
            showToast(`Đã gửi thông báo cho ${form.userId}!`, 'success');
        } catch (err) {
            console.error(err);
            showToast('Gửi thông báo thất bại!', 'error');
        } finally {
            setLoading(false);
        }
    };

    const sendNotification = async () => {
        if (!form.title || !form.message) {
            showToast('Vui lòng nhập tiêu đề và nội dung!', 'warning');
            return;
        }

        if (form.sendTo === 'USER' && !form.userId) {
            showToast('Vui lòng nhập Email/UserId người nhận!', 'warning');
            return;
        }

        if (form.sendTo === 'ALL') {
            await sendToAll();
        } else {
            await sendToUser();
        }

        // reset form sau khi gửi
        setForm({ id_notifi: '', title: '', message: '', id_type: '', sendTo: 'ALL', userId: '' });
    };

    return (
        <div className="w-full min-w-0 max-w-full space-y-6 p-3 md:p-6">
            <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
                    <Bell className="h-6 w-6 text-orange-600" />
                    Quản lý thông báo
                </h2>

                <button
                    onClick={openAdd}
                    className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm text-white shadow transition-all hover:bg-orange-600"
                >
                    <Plus className="h-4 w-4" /> Thêm thông báo
                </button>
            </div>

            <div className="space-y-4 rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="text-lg font-medium">
                    Gửi thông báo {form.title && <span className="text-orange-600">(đang chọn)</span>}
                </h3>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                    <input
                        className="col-span-1 rounded-xl border border-gray-300 p-4 outline-orange-500"
                        placeholder="Tiêu đề"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />

                    <input
                        className="col-span-1 rounded-xl border border-gray-300 p-4 outline-orange-500"
                        placeholder="Nội dung"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />

                    <select
                        className="col-span-1 rounded-xl border border-gray-300 p-4 outline-orange-500"
                        value={form.sendTo}
                        onChange={(e) => setForm({ ...form, sendTo: e.target.value })}
                    >
                        <option value="ALL">Toàn bộ người dùng</option>
                        <option value="USER">Người dùng cụ thể</option>
                    </select>

                    <button
                        onClick={sendNotification}
                        className="col-span-1 flex items-center justify-center gap-1 rounded-lg bg-orange-600 px-3 py-2 text-white hover:bg-orange-700"
                    >
                        <Send size={18} /> Gửi thông báo
                    </button>
                </div>

                {form.sendTo === 'USER' && (
                    <input
                        className="w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                        placeholder="Nhập ID hoặc Email người nhận"
                        value={form.userId}
                        onChange={(e) => setForm({ ...form, userId: e.target.value })}
                    />
                )}
            </div>

            <div className="overflow-x-auto rounded-xl border shadow-sm">
                <table className="w-full min-w-[720px] table-fixed text-sm">
                    <thead className="bg-gray-50 text-gray-700">
                        <tr>
                            <th className="p-3 text-left">Tiêu đề</th>
                            <th className="p-3 text-left">Nội dung</th>
                            <th className="p-3 text-left">Loại</th>
                            <th className="p-3 text-left">Nhân viên tạo</th>
                            <th className="p-3 text-left">Ngày tạo</th>
                            <th className="p-3 text-center">Hành động</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.length > 0 ? (
                            data.map((item) => (
                                <tr
                                    key={item.id_notify}
                                    className="cursor-pointer border-t transition hover:bg-orange-50"
                                    onClick={() => selectNotification(item)}
                                >
                                    <td className="p-3">{item.title}</td>
                                    <td className="max-w-[240px] overflow-hidden text-ellipsis whitespace-nowrap p-3">
                                        {item.message}
                                    </td>
                                    <td className="p-3">{renderType(item.type)}</td>
                                    <td className="min-w-0 p-3">
                                        <p className="break-words font-medium">
                                            {item.staffName || 'Chưa có thông tin'}
                                        </p>
                                        <p className="break-all text-xs text-gray-500">{item.idStaff || '—'}</p>
                                    </td>
                                    <td className="break-words p-3">{item.created_at || '—'}</td>

                                    <td className="p-3">
                                        <div className="flex flex-wrap justify-center gap-2">
                                            <button
                                                title="Xem chi tiết"
                                                aria-label="Xem chi tiết"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setDetail(item);
                                                }}
                                                className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openEdit(item);
                                                }}
                                                className="rounded-md p-2 text-orange-600 hover:bg-orange-50"
                                            >
                                                <Edit3 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="py-4 text-center italic text-gray-500">
                                    Không có dữ liệu
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <div className="flex select-none items-center justify-center gap-2 bg-white p-3">
                    <button
                        disabled={page === 0}
                        onClick={() => loadData(page - 1)}
                        className="rounded-lg border p-2 hover:bg-orange-50 disabled:opacity-40"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => loadData(i)}
                            className={`rounded-lg border px-3 py-1 text-sm transition ${i === page ? 'border-orange-500 bg-orange-500 text-white' : 'hover:bg-orange-50'} `}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        disabled={page === totalPages - 1}
                        onClick={() => loadData(page + 1)}
                        className="rounded-lg border p-2 hover:bg-orange-50 disabled:opacity-40"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40">
                    <div className="relative max-h-[90vh] w-[460px] space-y-4 overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-lg font-semibold">{editing ? 'Chỉnh sửa thông báo' : 'Thêm thông báo'}</h3>

                        <input
                            className="w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                            placeholder="Tiêu đề"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />

                        <textarea
                            className="h-24 w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                            placeholder="Nội dung..."
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                        ></textarea>

                        <select
                            className="w-full rounded-xl border border-gray-300 p-4 outline-orange-500"
                            value={form.id_type}
                            onChange={(e) => setForm({ ...form, id_type: e.target.value })}
                        >
                            <option value="">-- Chọn loại thông báo --</option>
                            {types.map((t) => (
                                <option key={t.id} value={t.id}>
                                    {t.type} - {t.description}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={handleSave}
                            className="w-full rounded-lg bg-orange-600 py-2 text-white hover:bg-orange-700"
                        >
                            {editing ? 'Lưu thay đổi' : 'Thêm mới'}
                        </button>
                    </div>
                </div>
            )}

            {detail && (
                <div
                    className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/40 p-3"
                    onClick={() => setDetail(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mb-4 flex items-center justify-between border-b pb-3">
                            <h3 className="text-lg font-bold">Chi tiết thông báo</h3>
                            <button aria-label="Đóng" onClick={() => setDetail(null)}>
                                <X size={22} />
                            </button>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {[
                                ['ID thông báo', detail.id_notify],
                                ['ID người nhận', detail.id_user_notify],
                                ['Tiêu đề', detail.title],
                                ['Loại thông báo', detail.type],
                                ['ID loại', detail.id_type],
                                ['Tên nhân viên', detail.staffName],
                                ['ID nhân viên', detail.idStaff],
                                ['Thời gian gửi', detail.dateTime],
                                ['Ngày tạo', detail.created_at],
                                ['Cập nhật gần nhất', detail.updated_at],
                            ].map(([label, value]) => (
                                <div key={label} className="min-w-0 rounded-lg bg-gray-50 p-3">
                                    <p className="text-xs text-gray-500">{label}</p>
                                    <p className="mt-1 break-all text-sm font-medium">{value ?? 'Chưa có thông tin'}</p>
                                </div>
                            ))}
                            <div className="min-w-0 rounded-lg bg-orange-50 p-3 sm:col-span-2">
                                <p className="text-xs text-orange-700">Nội dung thông báo</p>
                                <p className="mt-1 whitespace-pre-wrap break-words text-sm">
                                    {detail.message || 'Chưa có nội dung'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            <LoadingOverlay show={loading} />
        </div>
    );
}
