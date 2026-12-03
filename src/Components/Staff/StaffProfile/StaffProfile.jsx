import React, { useContext, useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import OtpForm from '../../Client/OtpForm/OtpForm.jsx';
import axios from 'axios';
import {
    UserRound,
    Camera,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    BriefcaseBusiness,
    Building2,
    ShieldCheck,
    Pencil,
    Save,
    X,
    RefreshCw,
    Loader2,
    AlertCircle,
    IdCard,
    Eye,
    EyeOff,
    LockKeyhole,
} from 'lucide-react';
import { UserContext } from '../../../Context/UserContext';
import { useToast } from '../../../Context/ToastContext.jsx';
import getCookie from '../../../utils/getToken.js';
import { API_BASE_URL } from '../../../utils/api';
import avatarDefault from '../../../assets/default-avatar.jpg';

const STATUS = { ACTIVE: 'Đang hoạt động', INACTIVE: 'Không hoạt động', LOCKED: 'Đã khóa', SUSPENDED: 'Tạm đình chỉ' };
const dateInput = (value) => {
    if (!value) return '';
    if (Array.isArray(value))
        return `${value[0]}-${String(value[1]).padStart(2, '0')}-${String(value[2]).padStart(2, '0')}`;
    const s = String(value);
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
    const m = s.match(/^(\d{2})[-/](\d{2})[-/](\d{4})/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
};
const dateDisplay = (v) => dateInput(v).split('-').reverse().join('/') || 'Chưa cập nhật';
const toForm = (p) => ({
    full_name: p.full_name ?? '',
    email: p.email ?? '',
    phone_number: p.phone_number ?? '',
    address: p.address ?? '',
    dob: dateInput(p.dob),
    gender: { MALE: 'Nam', FEMALE: 'Nữ', Nam: 'Nam', Nữ: 'Nữ' }[p.gender] ?? '',
});
const avatarSrc = (v) => (!v ? avatarDefault : /^(data:|https?:|blob:)/i.test(v) ? v : `data:image/jpeg;base64,${v}`);
const errorText = (e) => e.response?.data?.message || e.response?.data?.detail || e.message || 'Có lỗi xảy ra';
const auth = () => ({ Authorization: `Bearer ${getCookie('token')}` });
const fieldClass =
    'w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 disabled:bg-slate-50 disabled:text-slate-600';
function Info({ icon: Icon, label, value }) {
    return (
        <div className="flex min-w-0 items-start gap-3 rounded-xl bg-slate-50 p-3">
            <span className="rounded-lg bg-white p-2 text-orange-600">
                <Icon size={18} />
            </span>
            <div className="min-w-0">
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-1 break-words text-sm font-semibold text-slate-800">{value || 'Chưa cập nhật'}</p>
            </div>
        </div>
    );
}
export default function StaffProfile() {
    const { user } = useContext(UserContext);
    const { showToast } = useToast();
    let stored = null;
    try {
        stored = JSON.parse(localStorage.getItem('user') || 'null');
    } catch {}
    const userId = String(user?.id_user || user?.idUser || stored?.id_user || stored?.idUser || '').trim();
    const [profile, setProfile] = useState(null);
    const [form, setForm] = useState(toForm({}));
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [avatarFile, setAvatarFile] = useState(null);
    const [preview, setPreview] = useState('');
    const fileRef = useRef(null);
    const busyRef = useRef(false);
    const load = useCallback(
        async (signal) => {
            if (!userId) {
                setError('Không tìm thấy ID người dùng. Vui lòng đăng nhập lại.');
                setLoading(false);
                return;
            }
            setLoading(true);
            setError('');
            try {
                const res = await axios.get(`${API_BASE_URL}/staff/profile/id=${encodeURIComponent(userId)}`, {
                    headers: auth(),
                    signal,
                });
                const p = res.data?.data;
                if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('Dữ liệu hồ sơ không hợp lệ');
                setProfile(p);
                setForm(toForm(p));
                setEditing(false);
            } catch (e) {
                if (!axios.isCancel(e)) setError(errorText(e));
            } finally {
                if (!signal?.aborted) setLoading(false);
            }
        },
        [userId],
    );
    useEffect(() => {
        const c = new AbortController();
        load(c.signal);
        return () => c.abort();
    }, [load]);
    useEffect(() => {
        if (!avatarFile) {
            setPreview('');
            return;
        }
        const url = URL.createObjectURL(avatarFile);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [avatarFile]);
    const cancel = () => {
        setForm(toForm(profile || {}));
        setEditing(false);
    };
    const save = async (e) => {
        e.preventDefault();
        if (busyRef.current || !editing) return;
        // staffId là khóa hồ sơ nhân viên nếu DTO trả về; không tự giả định bằng id_user.
        const staffId = profile?.id_user;
        if (!staffId) {
            showToast('API hồ sơ chưa trả về staffId. Vui lòng kiểm tra backend.', 'error');
            return;
        }
        if (
            !form.full_name.trim() ||
            !form.address.trim() ||
            !/^[0-9+][0-9\s-]{7,14}$/.test(form.phone_number.trim()) ||
            !['Nam', 'Nữ'].includes(form.gender)
        ) {
            showToast('Vui lòng kiểm tra họ tên, địa chỉ, số điện thoại và giới tính.', 'error');
            return;
        }
        if (form.dob && form.dob > new Date().toLocaleDateString('en-CA')) {
            showToast('Ngày sinh không hợp lệ.', 'error');
            return;
        }
        busyRef.current = true;
        setSaving(true);
        try {
            const res = await axios.put(
                `${API_BASE_URL}/staff/profile`,
                {
                    full_name: form.full_name.trim(),
                    email: profile.email,
                    gender: form.gender,
                    phone_number: form.phone_number.trim(),
                    address: form.address.trim(),
                    dob: form.dob || null,
                    staffId: String(staffId),
                },
                { headers: auth() },
            );
            showToast(res.data?.message || 'Cập nhật thông tin thành công', 'success');
            await load();
        } catch (e) {
            showToast(errorText(e), 'error');
        } finally {
            busyRef.current = false;
            setSaving(false);
        }
    };
    const chooseAvatar = (e) => {
        const f = e.target.files?.[0];
        e.target.value = '';
        if (!f) return;
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 5 * 1024 * 1024) {
            showToast('Chọn ảnh JPG, PNG hoặc WEBP tối đa 5 MB.', 'error');
            return;
        }
        setAvatarFile(f);
    };
    const upload = async () => {
        if (!avatarFile || !userId || busyRef.current) return;
        busyRef.current = true;
        setUploading(true);
        try {
            const body = new FormData();
            body.append('id_user', userId);
            body.append('avatar', avatarFile);
            const res = await axios.put(`${API_BASE_URL}/staff/profile/avatar/`, body, { headers: auth() });
            showToast(res.data?.message || 'Cập nhật ảnh đại diện thành công', 'success');
            setAvatarFile(null);
            await load();
        } catch (e) {
            showToast(errorText(e), 'error');
        } finally {
            busyRef.current = false;
            setUploading(false);
        }
    };
    const busy = saving || uploading || loading;
    const field = (key, label, type = 'text') => (
        <label className="flex min-w-0 flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700">{label}</span>
            <input
                type={type}
                className={fieldClass}
                value={form[key]}
                disabled={!editing || busy}
                onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
            />
        </label>
    );
    const status = profile?.statusAccount ?? profile?.status_account;
    const staffId = profile?.id_user;
    return (
        <main className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6 p-1 sm:p-4">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Thông tin cá nhân</h1>
                    <p className="mt-1 text-sm text-slate-500">Quản lý hồ sơ và thông tin tài khoản nhân viên</p>
                </div>
                <button
                    type="button"
                    disabled={busy || editing}
                    onClick={() => load()}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 disabled:opacity-50"
                >
                    <RefreshCw size={17} className={loading ? 'animate-spin' : ''} /> Làm mới
                </button>
            </header>
            {loading ? (
                <div className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border bg-white text-slate-500">
                    <Loader2 className="animate-spin text-orange-600" /> Đang tải hồ sơ...
                </div>
            ) : error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
                    <div className="flex gap-2">
                        <AlertCircle size={20} />
                        {error}
                    </div>
                    <button onClick={() => load()} className="mt-3 font-semibold underline">
                        Thử lại
                    </button>
                </div>
            ) : (
                profile && (
                    <div className="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
                        <section className="self-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="h-28 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-500" />
                            <div className="px-5 pb-5">
                                <div className="relative -mt-12 w-fit">
                                    <img
                                        src={avatarSrc(profile.avatarBase64)}
                                        onError={(e) => {
                                            if (e.currentTarget.src !== avatarDefault)
                                                e.currentTarget.src = avatarDefault;
                                        }}
                                        alt="Ảnh đại diện"
                                        className="h-24 w-24 rounded-full border-4 border-white bg-white object-cover shadow"
                                    />
                                    <button
                                        type="button"
                                        title="Đổi ảnh đại diện"
                                        disabled={busy || editing}
                                        onClick={() => fileRef.current?.click()}
                                        className="absolute bottom-0 right-0 rounded-full border-2 border-white bg-orange-600 p-2 text-white disabled:opacity-50"
                                    >
                                        <Camera size={17} />
                                    </button>
                                </div>
                                <input
                                    ref={fileRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="hidden"
                                    onChange={chooseAvatar}
                                />
                                <h2 className="mt-4 break-words text-xl font-bold text-slate-900">
                                    {profile.full_name || 'Nhân viên'}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    {profile.position || 'Nhân viên KingTech'}
                                </p>
                                <span
                                    className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}
                                >
                                    <ShieldCheck size={14} />
                                    {STATUS[status] || status || 'Chưa xác định'}
                                </span>
                                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                                    <Info icon={IdCard} label="ID nhân viên" value={staffId} />
                                    <Info icon={Building2} label="Phòng ban" value={profile.department} />
                                    <Info icon={BriefcaseBusiness} label="Chức vụ" value={profile.position} />
                                    <Info
                                        icon={CalendarDays}
                                        label="Ngày vào làm"
                                        value={dateDisplay(profile.hiredAt)}
                                    />
                                    <Info
                                        icon={ShieldCheck}
                                        label="Trạng thái nhân viên"
                                        value={profile.status_staff}
                                    />
                                </div>
                            </div>
                        </section>
                        <section className="min-w-0 self-start rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
                                <div className="flex items-center gap-3">
                                    <span className="rounded-xl bg-orange-50 p-3 text-orange-600">
                                        <UserRound size={22} />
                                    </span>
                                    <div>
                                        <h2 className="font-bold text-slate-900">Hồ sơ cá nhân</h2>
                                        <p className="text-xs text-slate-500">Thông tin liên hệ và cá nhân</p>
                                    </div>
                                </div>
                                {!editing && (
                                    <button
                                        type="button"
                                        disabled={busy}
                                        onClick={() => setEditing(true)}
                                        className="flex items-center gap-2 rounded-xl bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-100"
                                    >
                                        <Pencil size={16} /> Chỉnh sửa
                                    </button>
                                )}
                            </div>
                            <form onSubmit={save} className="space-y-5 p-5 sm:p-6">
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                    {field('full_name', 'Họ và tên')}
                                    {field('phone_number', 'Số điện thoại', 'tel')}
                                    <label className="flex min-w-0 flex-col gap-2">
                                        <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                            <Mail size={16} /> Email
                                        </span>
                                        <input
                                            type="email"
                                            className={fieldClass}
                                            value={profile.email ?? ''}
                                            disabled
                                        />
                                        <span className="text-xs text-slate-500">Email không được phép chỉnh sửa.</span>
                                    </label>
                                    {field('dob', 'Ngày sinh', 'date')}
                                    <label className="flex flex-col gap-2">
                                        <span className="text-sm font-semibold text-slate-700">Giới tính</span>
                                        <select
                                            className={fieldClass}
                                            disabled={!editing || busy}
                                            value={form.gender}
                                            onChange={(e) => setForm((p) => ({ ...p, gender: e.target.value }))}
                                        >
                                            <option value="">Chọn giới tính</option>
                                            <option value="Nam">Nam</option>
                                            <option value="Nữ">Nữ</option>
                                        </select>
                                    </label>
                                    <div className="md:col-span-2">
                                        <label className="flex flex-col gap-2">
                                            <span className="text-sm font-semibold text-slate-700">Địa chỉ</span>
                                            <textarea
                                                rows={3}
                                                className={fieldClass}
                                                disabled={!editing || busy}
                                                value={form.address}
                                                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                                            />
                                        </label>
                                    </div>
                                </div>
                                {editing && (
                                    <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
                                        <button
                                            type="button"
                                            disabled={busy}
                                            onClick={cancel}
                                            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
                                        >
                                            Hủy thay đổi
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={busy}
                                            className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
                                        >
                                            {saving ? (
                                                <Loader2 size={17} className="animate-spin" />
                                            ) : (
                                                <Save size={17} />
                                            )}{' '}
                                            Lưu thay đổi
                                        </button>
                                    </div>
                                )}
                            </form>
                            <div className="mx-5 mb-5 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-2">
                                <Info
                                    icon={CalendarDays}
                                    label="Ngày tạo tài khoản"
                                    value={profile.createdAt || profile.created_at}
                                />
                                <Info
                                    icon={RefreshCw}
                                    label="Cập nhật gần nhất"
                                    value={profile.updatedAt || profile.updated_at}
                                />
                            </div>
                        </section>
                        <StaffPassword profile={profile} disabled={busy || editing || !!avatarFile} />
                    </div>
                )
            )}
            {avatarFile && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Đổi ảnh đại diện"
                    className="fixed inset-0 z-[9999] !m-0 flex items-center justify-center bg-slate-900/50 p-4"
                >
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold">Đổi ảnh đại diện</h2>
                            <button disabled={uploading} onClick={() => setAvatarFile(null)} title="Đóng">
                                <X size={22} />
                            </button>
                        </div>
                        <img
                            src={preview || avatarDefault}
                            alt="Xem trước ảnh"
                            className="mx-auto my-6 h-36 w-36 rounded-full object-cover ring-4 ring-orange-100"
                        />
                        <p className="break-all text-center text-sm text-slate-500">{avatarFile.name}</p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                disabled={uploading}
                                onClick={() => setAvatarFile(null)}
                                className="rounded-xl border px-4 py-2.5 text-sm"
                            >
                                Hủy
                            </button>
                            <button
                                disabled={uploading}
                                onClick={upload}
                                className="flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                            >
                                {uploading && <Loader2 size={16} className="animate-spin" />} Lưu ảnh
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

function StaffPassword({ profile, disabled }) {
    const { setUser } = useContext(UserContext);
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [values, setValues] = useState({ old: '', next: '', confirm: '' });
    const [visible, setVisible] = useState({});
    const [loading, setLoading] = useState(false);
    const lock = useRef(false);
    const valid = Boolean(
        profile.email && values.old && values.next && values.confirm === values.next && values.old !== values.next,
    );
    const sendOtp = async (e) => {
        e.preventDefault();
        if (!valid || disabled || lock.current) return;
        lock.current = true;
        setLoading(true);
        try {
            await axios.post(
                `${API_BASE_URL}/changepassword/`,
                {
                    old_password: values.old,
                    new_password: values.next,
                    email: profile.email,
                },
                { headers: auth(), withCredentials: true },
            );
            setValues({ old: '', next: '', confirm: '' });
            setVisible({});
            setStep(2);
            showToast('OTP đã được gửi về email', 'success');
        } catch (err) {
            showToast(errorText(err), 'error');
        } finally {
            lock.current = false;
            setLoading(false);
        }
    };
    const verifyOtp = async (otp) => {
        if (lock.current) return;
        lock.current = true;
        setLoading(true);
        try {
            await axios.post(
                `${API_BASE_URL}/verify-otp/`,
                {
                    otp,
                    email: profile.email,
                    type: 'CHANGE_PASSWORD',
                },
                { headers: auth(), withCredentials: true },
            );
            showToast('Đổi mật khẩu thành công. Vui lòng đăng nhập lại.', 'success');
            localStorage.removeItem('user');
            localStorage.removeItem('staffActiveMenu');
            document.cookie = 'token=; Max-Age=0; path=/';
            setUser(null);
            navigate('/login', { replace: true });
        } catch (err) {
            showToast(errorText(err), 'error');
        } finally {
            lock.current = false;
            setLoading(false);
        }
    };
    return (
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-start-2">
            <div className="flex items-center gap-3 border-b border-slate-100 p-5">
                <span className="rounded-xl bg-orange-50 p-3 text-orange-600">
                    <ShieldCheck size={22} />
                </span>
                <div>
                    <h2 className="font-bold text-slate-900">Bảo mật tài khoản</h2>
                    <p className="text-xs text-slate-500">Đổi mật khẩu và xác thực qua email</p>
                </div>
            </div>
            {step === 2 ? (
                <div className="min-w-0 space-y-4 p-5 sm:p-6">
                    <p className="break-all text-sm text-slate-600">Xác thực OTP gửi đến {profile.email}</p>
                    <div className={loading ? 'pointer-events-none opacity-60' : ''} aria-busy={loading}>
                        <OtpForm email={profile.email} onVerify={verifyOtp} />
                    </div>
                    {loading && (
                        <p className="flex items-center gap-2 text-sm text-orange-600">
                            <Loader2 size={16} className="animate-spin" /> Đang xác thực...
                        </p>
                    )}
                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => setStep(1)}
                        className="text-sm font-semibold text-slate-600 hover:text-orange-600"
                    >
                        Quay lại đổi mật khẩu
                    </button>
                </div>
            ) : (
                <form onSubmit={sendOtp} className="space-y-5 p-5 sm:p-6">
                    {[
                        ['old', 'Mật khẩu hiện tại'],
                        ['next', 'Mật khẩu mới'],
                        ['confirm', 'Xác nhận mật khẩu mới'],
                    ].map(([key, label]) => (
                        <label key={key} className="flex min-w-0 flex-col gap-2">
                            <span className="text-sm font-semibold text-slate-700">{label}</span>
                            <span className="relative block">
                                <LockKeyhole
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    type={visible[key] ? 'text' : 'password'}
                                    autoComplete={key === 'old' ? 'current-password' : 'new-password'}
                                    value={values[key]}
                                    disabled={disabled || loading}
                                    onChange={(e) => setValues((p) => ({ ...p, [key]: e.target.value }))}
                                    className={`${fieldClass} !pl-10 !pr-12`}
                                    required
                                />
                                <button
                                    type="button"
                                    aria-label={visible[key] ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                                    onClick={() => setVisible((p) => ({ ...p, [key]: !p[key] }))}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-600"
                                >
                                    {visible[key] ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </span>
                        </label>
                    ))}
                    {values.confirm && values.confirm !== values.next && (
                        <p className="text-sm text-red-600">Mật khẩu xác nhận không khớp.</p>
                    )}
                    {values.next && values.next === values.old && (
                        <p className="text-sm text-red-600">Mật khẩu mới phải khác mật khẩu hiện tại.</p>
                    )}
                    <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                        <Mail size={18} className="shrink-0 text-orange-600" />
                        <span className="min-w-0 break-words">
                            Mã OTP sẽ được gửi đến email đã đăng ký: <strong>{profile.email || 'Chưa cập nhật'}</strong>
                            .
                        </span>
                    </div>
                    <button
                        type="submit"
                        disabled={!valid || disabled || loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}{' '}
                        {loading ? 'Đang gửi OTP...' : 'Đổi mật khẩu'}
                    </button>
                </form>
            )}
        </section>
    );
}
