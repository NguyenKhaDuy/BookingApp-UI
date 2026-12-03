import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
    Users,
    UserPlus,
    UserCheck,
    UserX,
    Search,
    RefreshCw,
    Eye,
    Pencil,
    Trash2,
    X,
    ChevronLeft,
    ChevronRight,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    BriefcaseBusiness,
    Building2,
    Loader2,
    ShieldCheck,
    UserRound,
    Save,
    AlertTriangle,
} from 'lucide-react';
import { API_BASE_URL } from '../../../../utils/api.js';
import getCookie from '../../../../utils/getToken.js';
import { useToast } from '../../../../Context/ToastContext.jsx';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 20000,
});

api.interceptors.request.use((config) => {
    const token = getCookie('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

const EMPTY_FORM = {
    idStaff: '',
    idRole: '',
    full_name: '',
    email: '',
    phone_number: '',
    address: '',
    dob: '',
    gender: 'Nam',
    position: '',
    department: '',
    hiredAt: '',
    statusAccount: '',
    status_id: '',
};

const uniqueRoles = (roles) =>
    Array.from(
        new Map(
            (Array.isArray(roles) ? roles : [])
                .filter((role) => role?.id_role && role?.role_name)
                .map((role) => [String(role.id_role), role]),
        ).values(),
    );

const getStaffRoles = (staff) => uniqueRoles(staff?.roleDTOS);

const STATUS_LABELS = {
    ACTIVE: 'Đang hoạt động',
    INACTIVE: 'Không hoạt động',
    LOCKED: 'Bị khóa',
    SUSPENDED: 'Tạm dừng',
};
const ACCOUNT_STATUSES = Object.keys(STATUS_LABELS);
const isActive = (status) => status === 'ACTIVE';
const getStatusLabel = (status) => STATUS_LABELS[status] || status || 'Chưa xác định';
const getStaffStatusId = (staff, statuses) => {
    const raw = staff?.status_id || staff?.id_status || staff?.status_staff;
    if (!raw) return '';
    const matches = statuses.filter((item) => String(item.id_status) === String(raw) || item.nameStatus === raw);
    return matches.length === 1 ? matches[0].id_status : '';
};
const formatStaffStatus = (item) =>
    item.description?.trim() ? `${item.nameStatus} - ${item.description}` : item.nameStatus;

const getStaffStatusName = (staff, statuses) => {
    const id = getStaffStatusId(staff, statuses);
    const item = statuses.find((item) => item.id_status === id);
    return item ? formatStaffStatus(item) : staff?.status_staff || 'Chưa xác định';
};

const toInputDate = (value) => {
    if (!value) return '';

    if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
        return value.substring(0, 10);
    }

    const parts = value.split(/[-/]/);

    if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }

    return '';
};

const formatDate = (value) => {
    if (!value) return 'Chưa cập nhật';

    const date = toInputDate(value);

    if (!date) return value;

    const [year, month, day] = date.split('-');

    return `${day}/${month}/${year}`;
};

const getErrorMessage = (error) => error.response?.data?.message || error.message || 'Đã xảy ra lỗi. Vui lòng thử lại.';

const getInitials = (name) => {
    if (!name) return 'NV';

    return name
        .trim()
        .split(/\s+/)
        .slice(-2)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
};

/* =========================================
   AVATAR
========================================= */

function Avatar({ staff, size = 'md' }) {
    const [imageError, setImageError] = useState(false);

    const sizes = {
        sm: 'h-9 w-9 text-xs',
        md: 'h-11 w-11 text-sm',
        lg: 'h-24 w-24 text-2xl',
    };

    const avatar = staff?.avatarBase64;

    useEffect(() => {
        setImageError(false);
    }, [avatar]);

    const src = avatar
        ? avatar.startsWith('data:') || avatar.startsWith('http')
            ? avatar
            : `data:image/jpeg;base64,${avatar}`
        : '';

    return (
        <div
            className={`${sizes[size]} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-100 font-bold text-orange-600 ring-2 ring-white`}
        >
            {src && !imageError ? (
                <img
                    src={src}
                    alt={staff.full_name}
                    className="h-full w-full object-cover"
                    onError={() => setImageError(true)}
                />
            ) : (
                getInitials(staff?.full_name)
            )}
        </div>
    );
}

/* =========================================
   STATUS BADGE
========================================= */

function StatusBadge({ status }) {
    const styles = {
        ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-100',
        INACTIVE: 'bg-slate-100 text-slate-600 border-slate-200',
        LOCKED: 'bg-red-50 text-red-700 border-red-100',
        SUSPENDED: 'bg-amber-50 text-amber-700 border-amber-100',
    };
    return (
        <span
            className={`inline-flex max-w-full items-center gap-1 whitespace-normal break-words rounded-lg border px-1.5 py-1 text-xs font-semibold ${styles[status] || styles.INACTIVE}`}
        >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
            {getStatusLabel(status)}
        </span>
    );
}

/* =========================================
   STATISTICS
========================================= */

function StaffStats({ staffs, totalPages }) {
    const active = staffs.filter((staff) => isActive(staff.statusAccount)).length;

    const stats = [
        {
            title: 'Nhân viên trên trang',
            value: staffs.length,
            icon: Users,
            color: 'text-blue-600',
            background: 'bg-blue-50',
        },
        {
            title: 'Đang hoạt động',
            value: active,
            icon: UserCheck,
            color: 'text-emerald-600',
            background: 'bg-emerald-50',
        },
        {
            title: 'Trạng thái khác',
            value: staffs.length - active,
            icon: UserX,
            color: 'text-red-500',
            background: 'bg-red-50',
        },
        {
            title: 'Tổng số trang',
            value: totalPages,
            icon: Building2,
            color: 'text-orange-600',
            background: 'bg-orange-50',
        },
    ];

    return (
        <div className="grid min-w-0 grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">{item.title}</p>

                                <h3 className="mt-1 text-2xl font-bold text-slate-900">{item.value}</h3>
                            </div>

                            <div
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${item.background}`}
                            >
                                <Icon size={23} className={item.color} />
                            </div>
                        </div>

                        <p className="mt-3 text-xs text-slate-400">Dữ liệu quản lý nhân viên</p>
                    </div>
                );
            })}
        </div>
    );
}

/* =========================================
   MODAL CHUNG
========================================= */

function Modal({ title, subtitle, icon: Icon, children, onClose, maxWidth = 'max-w-2xl', busy = false }) {
    useEffect(() => {
        const oldOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event) => {
            if (event.key === 'Escape' && !busy) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = oldOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose, busy]);

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
            onClick={() => !busy && onClose()}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className={`flex max-h-[92vh] w-full ${maxWidth} flex-col overflow-hidden rounded-2xl bg-white shadow-2xl`}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                    <div className="flex items-center gap-3">
                        {Icon && (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                                <Icon size={23} />
                            </div>
                        )}

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">{title}</h2>

                            {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
                        </div>
                    </div>

                    <button
                        type="button"
                        disabled={busy}
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                    >
                        <X size={22} />
                    </button>
                </div>

                {children}
            </div>
        </div>
    );
}

/* =========================================
   INPUT FORM
========================================= */

function FormField({
    label,
    name,
    value,
    onChange,
    error,
    icon: Icon,
    type = 'text',
    placeholder,
    required = false,
    options,
    max,
}) {
    const className = `w-full min-w-0 max-w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-4 focus:ring-orange-100 ${
        Icon ? 'pl-10' : ''
    } ${error ? 'border-red-400' : 'border-slate-200 focus:border-orange-500'}`;

    return (
        <div className="min-w-0">
            <label htmlFor={`staff-${name}`} className="mb-2 block text-sm font-semibold text-slate-700">
                {label}

                {required && <span className="ml-1 text-red-500">*</span>}
            </label>

            <div className="relative min-w-0">
                {Icon && (
                    <Icon
                        size={17}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                )}

                {options ? (
                    <select
                        id={`staff-${name}`}
                        name={name}
                        value={value || ''}
                        onChange={onChange}
                        className={`${className} truncate`}
                    >
                        <option value="">-- Chọn {label.toLowerCase()} --</option>

                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                        id={`staff-${name}`}
                        name={name}
                        type={type}
                        value={value || ''}
                        onChange={onChange}
                        placeholder={placeholder}
                        max={max}
                        className={className}
                    />
                )}
            </div>

            {name === 'status_id' && value && (
                <p className="mt-1 break-words text-xs leading-relaxed text-slate-500">
                    {options?.find((option) => String(option.value) === String(value))?.label}
                </p>
            )}

            {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
        </div>
    );
}

/* =========================================
   MODAL THÊM / SỬA NHÂN VIÊN
========================================= */

function StaffFormModal({ mode, staff, statuses, staffStatuses, onClose, onSuccess, notify }) {
    const editing = mode === 'edit';

    const [form, setForm] = useState(() => {
        if (!editing) {
            return {
                ...EMPTY_FORM,
                statusAccount: statuses.find(isActive) || statuses[0] || '',
            };
        }

        return {
            idStaff: staff.idStaff || staff.id_staff || staff.id_user || staff.idUser || '',
            idRole: getStaffRoles(staff).length === 1 ? getStaffRoles(staff)[0].id_role : '',
            full_name: staff.full_name || '',
            email: staff.email || '',
            phone_number: staff.phone_number || '',
            address: staff.address || '',
            dob: toInputDate(staff.dob),
            gender: { MALE: 'Nam', FEMALE: 'Nữ' }[staff.gender] || staff.gender || '',
            position: staff.position || '',
            department: staff.department || '',
            hiredAt: toInputDate(staff.hiredAt || staff.hired_at),
            statusAccount: staff.statusAccount || '',
            status_id: getStaffStatusId(staff, staffStatuses),
        };
    });

    useEffect(() => {
        if (editing) {
            setForm((previous) =>
                previous.status_id ? previous : { ...previous, status_id: getStaffStatusId(staff, staffStatuses) },
            );
        }
    }, [editing, staff, staffStatuses]);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [roles, setRoles] = useState([]);
    const [loadingRoles, setLoadingRoles] = useState(true);
    const [roleError, setRoleError] = useState('');
    const [roleRetry, setRoleRetry] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        setLoadingRoles(true);
        setRoleError('');
        api.get('/admin/role/all', { signal: controller.signal })
            .then(({ data }) => {
                if (!Array.isArray(data?.data)) throw new Error('Danh sách quyền không hợp lệ');
                const items = uniqueRoles(data.data);
                setRoles(items);
                if (!items.length) setRoleError('Không có quyền nào trong hệ thống.');
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setRoles([]);
                    setRoleError(getErrorMessage(error));
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoadingRoles(false);
            });
        return () => controller.abort();
    }, [roleRetry]);

    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0'),
    ].join('-');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: '',
        }));
    };

    const validate = () => {
        const newErrors = {};

        if (!form.full_name.trim()) {
            newErrors.full_name = 'Vui lòng nhập họ và tên';
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            newErrors.email = 'Email không hợp lệ';
        }

        if (!/^(0\d{9}|\+84\d{9})$/.test(form.phone_number.trim())) {
            newErrors.phone_number = 'Số điện thoại không hợp lệ';
        }

        if (!form.address.trim()) {
            newErrors.address = 'Vui lòng nhập địa chỉ';
        }

        if (!form.dob) {
            newErrors.dob = 'Vui lòng chọn ngày sinh';
        } else if (form.dob > localToday) {
            newErrors.dob = 'Ngày sinh không hợp lệ';
        }

        if (!form.gender) {
            newErrors.gender = 'Vui lòng chọn giới tính';
        }

        if (!form.position.trim()) {
            newErrors.position = 'Vui lòng nhập chức vụ';
        }

        if (!form.department.trim()) {
            newErrors.department = 'Vui lòng nhập bộ phận';
        }

        if (!form.hiredAt) {
            newErrors.hiredAt = 'Vui lòng chọn ngày vào làm';
        }

        if (!statuses.includes(form.statusAccount)) {
            newErrors.statusAccount = 'Vui lòng chọn trạng thái';
        }

        if (!staffStatuses.some((item) => String(item.id_status) === String(form.status_id))) {
            newErrors.status_id = 'Vui lòng chọn trạng thái nhân viên';
        }

        if (!roles.some((role) => String(role.id_role) === String(form.idRole))) {
            newErrors.idRole = 'Vui lòng chọn quyền hợp lệ';
        }

        if (editing && !form.idStaff) {
            newErrors.idStaff = 'Không tìm thấy ID nhân viên cần cập nhật';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loadingRoles || submitting || !validate()) return;

        try {
            setSubmitting(true);

            const payload = {
                full_name: form.full_name.trim(),
                email: form.email.trim(),
                phone_number: form.phone_number.trim(),
                address: form.address.trim(),
                dob: form.dob,
                gender: form.gender,
                position: form.position.trim(),
                department: form.department.trim(),
                hiredAt: form.hiredAt,
                statusAccount: form.statusAccount,
                status_id: form.status_id,
            };

            payload.idRole = form.idRole;

            let response;
            if (editing) {
                payload.idStaff = String(form.idStaff).trim();

                response = await api.put('/admin/staff', payload, {
                    headers: { 'Content-Type': 'application/json' },
                });
            } else {
                response = await api.post('/admin/register/staff/', payload);
            }

            onSuccess(
                response.data?.message ||
                    (editing
                        ? 'Cập nhật thông tin nhân viên thành công.'
                        : 'Tạo tài khoản nhân viên thành công. Mật khẩu đã được gửi qua email.'),
            );
        } catch (error) {
            notify('error', getErrorMessage(error));
        } finally {
            setSubmitting(false);
        }
    };

    const commonProps = {
        onChange: handleChange,
    };

    return (
        <Modal
            title={editing ? 'Cập nhật nhân viên' : 'Thêm nhân viên mới'}
            subtitle={
                editing
                    ? 'Chỉnh sửa thông tin và trạng thái tài khoản'
                    : 'Tạo tài khoản nhân viên cho hệ thống KingTech'
            }
            icon={editing ? Pencil : UserPlus}
            onClose={onClose}
            busy={submitting}
        >
            <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                <div className="min-h-0 overflow-y-auto overflow-x-hidden px-4 py-4">
                    {!editing && (
                        <div className="mb-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                            <ShieldCheck size={22} className="shrink-0 text-blue-600" />

                            <div>
                                <p className="text-sm font-semibold text-blue-800">Tự động tạo mật khẩu</p>

                                <p className="mt-1 text-xs leading-relaxed text-blue-600">
                                    Hệ thống sẽ tạo mật khẩu và gửi đến email của nhân viên sau khi đăng ký thành công.
                                </p>
                            </div>
                        </div>
                    )}

                    {errors.idStaff && (
                        <div className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">{errors.idStaff}</div>
                    )}

                    <div className="mb-3 flex items-center gap-2">
                        <UserRound size={19} className="text-orange-500" />

                        <h3 className="font-bold text-slate-800">Thông tin cá nhân</h3>
                    </div>

                    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                        <FormField
                            {...commonProps}
                            label="Họ và tên"
                            name="full_name"
                            value={form.full_name}
                            error={errors.full_name}
                            icon={UserRound}
                            placeholder="Nguyễn Văn A"
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Email"
                            name="email"
                            type="email"
                            value={form.email}
                            error={errors.email}
                            icon={Mail}
                            placeholder="example@gmail.com"
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Số điện thoại"
                            name="phone_number"
                            value={form.phone_number}
                            error={errors.phone_number}
                            icon={Phone}
                            placeholder="0901234567"
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Ngày sinh"
                            name="dob"
                            type="date"
                            max={localToday}
                            value={form.dob}
                            error={errors.dob}
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Giới tính"
                            name="gender"
                            value={form.gender}
                            error={errors.gender}
                            options={[
                                {
                                    value: 'Nam',
                                    label: 'Nam',
                                },
                                {
                                    value: 'Nữ',
                                    label: 'Nữ',
                                },
                                {
                                    value: 'OTHER',
                                    label: 'Khác',
                                },
                            ]}
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Địa chỉ"
                            name="address"
                            value={form.address}
                            error={errors.address}
                            icon={MapPin}
                            placeholder="Nhập địa chỉ"
                            required
                        />
                    </div>

                    <div className="my-4 border-t border-slate-100" />

                    <div className="mb-3 flex items-center gap-2">
                        <BriefcaseBusiness size={19} className="text-orange-500" />

                        <h3 className="font-bold text-slate-800">Thông tin công việc</h3>
                    </div>

                    <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                        <FormField
                            {...commonProps}
                            label="Chức vụ"
                            name="position"
                            value={form.position}
                            error={errors.position}
                            icon={BriefcaseBusiness}
                            placeholder="Nhân viên điều phối"
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Bộ phận"
                            name="department"
                            value={form.department}
                            error={errors.department}
                            icon={Building2}
                            placeholder="Vận hành dịch vụ"
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Ngày vào làm"
                            name="hiredAt"
                            type="date"
                            value={form.hiredAt}
                            error={errors.hiredAt}
                            required
                        />

                        <FormField
                            {...commonProps}
                            label="Trạng thái nhân viên"
                            name="status_id"
                            value={form.status_id}
                            error={errors.status_id}
                            options={staffStatuses.map((item) => ({
                                value: item.id_status,
                                label: formatStaffStatus(item),
                            }))}
                            required
                        />

                        <div className="min-w-0">
                            <FormField
                                {...commonProps}
                                label="Quyền tài khoản"
                                name="idRole"
                                value={form.idRole}
                                error={errors.idRole}
                                icon={ShieldCheck}
                                options={roles.map((role) => ({ value: role.id_role, label: role.role_name }))}
                                required
                            />
                            {loadingRoles && <p className="mt-1 text-xs text-slate-500">Đang tải danh sách quyền...</p>}
                            {roleError && (
                                <div className="mt-1 text-xs text-red-600">
                                    {roleError}{' '}
                                    <button
                                        type="button"
                                        className="underline"
                                        onClick={() => setRoleRetry((n) => n + 1)}
                                    >
                                        Thử lại
                                    </button>
                                </div>
                            )}
                        </div>

                        <FormField
                            {...commonProps}
                            label="Trạng thái tài khoản"
                            name="statusAccount"
                            value={form.statusAccount}
                            error={errors.statusAccount}
                            options={statuses.map((status) => ({
                                value: status,
                                label: getStatusLabel(status),
                            }))}
                            required
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50 px-4 py-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                    >
                        Hủy bỏ
                    </button>

                    <button
                        type="submit"
                        disabled={submitting || loadingRoles || !roles.length}
                        className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
                    >
                        {submitting ? (
                            <Loader2 size={17} className="animate-spin" />
                        ) : editing ? (
                            <Save size={17} />
                        ) : (
                            <UserPlus size={17} />
                        )}

                        {submitting ? 'Đang xử lý...' : editing ? 'Lưu thay đổi' : 'Tạo nhân viên'}
                    </button>
                </div>
            </form>
        </Modal>
    );
}

/* =========================================
   MODAL CHI TIẾT
========================================= */

function StaffDetailModal({ staff, staffStatuses, onClose, onEdit }) {
    const roles = getStaffRoles(staff);
    const genderLabels = {
        MALE: 'Nam',
        FEMALE: 'Nữ',
        OTHER: 'Khác',
    };

    const personalInfo = [
        {
            label: 'Email',
            value: staff.email,
            icon: Mail,
        },
        {
            label: 'Số điện thoại',
            value: staff.phone_number,
            icon: Phone,
        },
        {
            label: 'Ngày sinh',
            value: staff.dob,
            icon: CalendarDays,
        },
        {
            label: 'Giới tính',
            value: genderLabels[staff.gender] || staff.gender,
            icon: UserRound,
        },
        {
            label: 'Địa chỉ',
            value: staff.address,
            icon: MapPin,
        },
    ];

    const workInfo = [
        {
            label: 'Mã nhân viên',
            value: staff.id_user,
        },
        {
            label: 'Chức vụ',
            value: staff.position,
        },
        {
            label: 'Bộ phận',
            value: staff.department,
        },
        {
            label: 'Ngày vào làm',
            value: staff.hiredAt,
        },
        {
            label: 'Trạng thái nhân viên',
            value: getStaffStatusName(staff, staffStatuses),
        },
        {
            label: 'Ngày tạo',
            value: staff.createdAt,
        },
        {
            label: 'Cập nhật lần cuối',
            value: staff.updatedAt,
        },
    ];

    return (
        <Modal
            title="Chi tiết nhân viên"
            subtitle="Thông tin hồ sơ và tài khoản"
            icon={UserRound}
            onClose={onClose}
            maxWidth="max-w-3xl"
        >
            <div className="min-h-0 overflow-y-auto overflow-x-hidden p-4">
                <div className="mb-6 flex flex-col items-center gap-5 rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-50 to-white p-6 sm:flex-row">
                    <Avatar staff={staff} size="lg" />

                    <div className="min-w-0 flex-1 text-center sm:text-left">
                        <h2 className="text-2xl font-bold text-slate-900">{staff.full_name}</h2>

                        <p className="mt-1 text-sm font-medium text-slate-500">{staff.position || 'Nhân viên'}</p>

                        <div className="mt-3">
                            <StatusBadge status={staff.statusAccount} />
                        </div>
                    </div>
                </div>

                <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-800">
                    <UserRound size={18} className="text-orange-500" />
                    Thông tin cá nhân
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {personalInfo.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                            >
                                <Icon size={19} className="mt-1 shrink-0 text-slate-400" />

                                <div className="min-w-0">
                                    <p className="text-xs text-slate-500">{item.label}</p>

                                    <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                                        {item.value || 'Chưa cập nhật'}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <h3 className="mb-4 mt-7 flex items-center gap-2 font-bold text-slate-800">
                    <BriefcaseBusiness size={18} className="text-orange-500" />
                    Thông tin công việc
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {workInfo.map((item) => (
                        <div key={item.label} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                            <p className="text-xs text-slate-500">{item.label}</p>

                            <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                                {item.value || 'Chưa cập nhật'}
                            </p>
                        </div>
                    ))}
                </div>
                <h3 className="mb-4 mt-7 flex items-center gap-2 font-bold text-slate-800">
                    <ShieldCheck size={18} className="text-orange-500" />
                    Quyền tài khoản ({roles.length})
                </h3>
                {roles.length === 0 ? (
                    <p className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-500">
                        Không có thông tin quyền tài khoản.
                    </p>
                ) : (
                    <div className="space-y-3">
                        {roles.map((role, index) => (
                            <div
                                key={role.id_role || index}
                                className="rounded-xl border border-orange-100 bg-orange-50/40 p-4"
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <ShieldCheck size={18} className="shrink-0 text-orange-600" />
                                    <span className="break-all font-bold text-orange-700">
                                        {role.role_name || 'Chưa cập nhật'}
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {[
                                        { label: 'Mã quyền', value: role.id_role },
                                        { label: 'Tên quyền', value: role.role_name },
                                        { label: 'Ngày tạo quyền', value: role.created_at },
                                        { label: 'Cập nhật quyền', value: role.updated_at },
                                    ].map((item) => (
                                        <div key={item.label} className="min-w-0">
                                            <p className="text-xs text-slate-500">{item.label}</p>
                                            <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                                                {item.value || 'Chưa cập nhật'}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50 px-4 py-3">
                <button
                    onClick={onClose}
                    className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600"
                >
                    Đóng
                </button>

                <button
                    onClick={() => onEdit(staff)}
                    className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
                >
                    <Pencil size={16} />
                    Chỉnh sửa
                </button>
            </div>
        </Modal>
    );
}

/* =========================================
   MODAL XÁC NHẬN XÓA
========================================= */

function StaffConfirmModal({ staff, onClose, onConfirm, loading }) {
    return (
        <Modal title="Xóa nhân viên" onClose={onClose} maxWidth="max-w-md" busy={loading}>
            <div className="px-6 py-7 text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
                    <Trash2 size={34} className="text-red-500" />
                </div>

                <h3 className="text-lg font-bold text-slate-900">Xác nhận xóa nhân viên?</h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Bạn có chắc chắn muốn xóa nhân viên
                    <span className="mx-1 font-bold text-slate-800">{staff.full_name}</span>
                    khỏi hệ thống không?
                </p>

                <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 p-3 text-left">
                    <AlertTriangle size={18} className="shrink-0 text-amber-600" />

                    <p className="text-xs leading-relaxed text-amber-700">
                        Thao tác này có thể ảnh hưởng đến dữ liệu nghiệp vụ liên quan đến nhân viên.
                    </p>
                </div>
            </div>

            <div className="flex gap-3 border-t border-slate-100 px-4 py-3">
                <button
                    disabled={loading}
                    onClick={onClose}
                    className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                    Hủy bỏ
                </button>

                <button
                    disabled={loading}
                    onClick={onConfirm}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                >
                    {loading ? <Loader2 size={17} className="animate-spin" /> : <Trash2 size={17} />}

                    {loading ? 'Đang xóa...' : 'Xác nhận xóa'}
                </button>
            </div>
        </Modal>
    );
}

/* =========================================
   BẢNG DANH SÁCH NHÂN VIÊN
========================================= */

function StaffTable({ staffs, staffStatuses, loading, onView, onEdit, onDelete, detailLoading }) {
    const columns = [
        'Nhân viên',
        'Liên hệ',
        'Chức vụ / Bộ phận',
        'Ngày vào làm',
        'Quyền',
        'Trạng thái nhân viên',
        'Trạng thái tài khoản',
        'Thao tác',
    ];

    return (
        <div className="w-full min-w-0 max-w-full overflow-x-auto">
            <table className="w-full min-w-[900px] table-fixed text-left">
                <colgroup>
                    {['16%', '18%', '13%', '10%', '10%', '13%', '10%', '10%'].map((width, index) => (
                        <col key={index} style={{ width }} />
                    ))}
                </colgroup>
                <thead className="border-y border-slate-100 bg-slate-50">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column}
                                className="break-words px-2 py-3 text-xs font-bold uppercase tracking-wide text-slate-500"
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                    {loading ? (
                        <tr>
                            <td colSpan={8}>
                                <div className="flex flex-col items-center justify-center py-20">
                                    <Loader2 size={32} className="animate-spin text-orange-500" />

                                    <p className="mt-3 text-sm text-slate-500">Đang tải danh sách nhân viên...</p>
                                </div>
                            </td>
                        </tr>
                    ) : staffs.length === 0 ? (
                        <tr>
                            <td colSpan={8}>
                                <div className="flex flex-col items-center justify-center py-20">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
                                        <Users size={35} className="shrink-0 text-slate-400" />
                                    </div>

                                    <h3 className="mt-4 font-semibold text-slate-800">Không tìm thấy nhân viên</h3>

                                    <p className="mt-1 text-sm text-slate-400">
                                        Hãy thay đổi bộ lọc hoặc thêm nhân viên mới.
                                    </p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        staffs.map((staff) => (
                            <tr key={staff.id_user} className="transition hover:bg-orange-50/30">
                                <td className="px-2 py-3">
                                    <div className="flex min-w-0 items-center gap-2">
                                        <Avatar staff={staff} size="sm" />

                                        <div className="min-w-0 flex-1">
                                            <p className="break-words text-xs font-bold text-slate-800">
                                                {staff.full_name}
                                            </p>

                                            <p className="mt-1 max-w-full truncate text-xs text-slate-400">
                                                {staff.idStaff || staff.id_staff || staff.id_user}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-2 py-3">
                                    <div className="flex min-w-0 items-start gap-1 text-xs text-slate-600">
                                        <Mail size={14} className="shrink-0 text-slate-400" />

                                        <span className="min-w-0 break-all" title={staff.email}>
                                            {staff.email || '---'}
                                        </span>
                                    </div>

                                    <div className="mt-2 flex flex-wrap items-center gap-1 text-xs text-slate-500">
                                        <Phone size={13} className="shrink-0 text-slate-400" />

                                        {staff.phone_number || '---'}
                                    </div>
                                </td>

                                <td className="px-2 py-3">
                                    <p className="break-words text-xs font-semibold text-slate-700">
                                        {staff.position || '---'}
                                    </p>

                                    <p className="mt-1 break-words text-xs text-slate-500">
                                        {staff.department || '---'}
                                    </p>
                                </td>

                                <td className="break-words px-2 py-3 text-sm text-slate-600">
                                    {formatDate(staff.hiredAt)}
                                </td>

                                <td className="px-2 py-3">
                                    <div className="flex flex-wrap gap-1">
                                        {getStaffRoles(staff).length ? (
                                            getStaffRoles(staff).map((role) => (
                                                <span
                                                    key={role.id_role}
                                                    className="break-all rounded-md bg-orange-50 px-2 py-1 text-xs font-semibold text-orange-700"
                                                >
                                                    {role.role_name}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-xs text-slate-400">Chưa có quyền</span>
                                        )}
                                    </div>
                                </td>

                                <td className="px-2 py-3">
                                    <span className="inline-block max-w-full whitespace-normal break-words rounded-md bg-blue-50 px-2 py-1 text-xs font-medium leading-snug text-blue-700">
                                        {getStaffStatusName(staff, staffStatuses)}
                                    </span>
                                </td>
                                <td className="px-2 py-3">
                                    <StatusBadge status={staff.statusAccount} />
                                </td>

                                <td className="px-2 py-3">
                                    <div className="flex flex-wrap items-center gap-1">
                                        <button
                                            title="Xem chi tiết"
                                            disabled={detailLoading}
                                            onClick={() => onView(staff)}
                                            className="rounded-lg bg-slate-100 p-1.5 text-slate-600 transition hover:bg-slate-200 disabled:opacity-50"
                                        >
                                            <Eye size={15} />
                                        </button>

                                        <button
                                            title="Chỉnh sửa"
                                            disabled={detailLoading}
                                            onClick={() => onEdit(staff)}
                                            className="rounded-lg bg-blue-50 p-1.5 text-blue-600 transition hover:bg-blue-100 disabled:opacity-50"
                                        >
                                            <Pencil size={15} />
                                        </button>

                                        <button
                                            title="Xóa nhân viên"
                                            onClick={() => onDelete(staff)}
                                            className="rounded-lg bg-red-50 p-1.5 text-red-500 transition hover:bg-red-100"
                                        >
                                            <Trash2 size={15} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

/* =========================================
   PHÂN TRANG
========================================= */

function Pagination({ page, totalPages, onChange, loading }) {
    const pages = Array.from(new Set([1, page - 1, page, page + 1, totalPages]))
        .filter((number) => number >= 1 && number <= totalPages)
        .sort((a, b) => a - b);

    return (
        <div className="flex flex-wrap items-center gap-1.5">
            <button
                disabled={page <= 1 || loading}
                onClick={() => onChange(page - 1)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ChevronLeft size={18} />
            </button>

            {pages.map((number, index) => (
                <React.Fragment key={number}>
                    {index > 0 && number - pages[index - 1] > 1 && <span className="px-1 text-slate-400">...</span>}

                    <button
                        disabled={loading}
                        onClick={() => onChange(number)}
                        className={`h-9 min-w-[36px] rounded-lg px-2 text-sm font-semibold transition ${
                            page === number
                                ? 'bg-orange-600 text-white'
                                : 'border border-slate-200 text-slate-600 hover:bg-orange-50'
                        }`}
                    >
                        {number}
                    </button>
                </React.Fragment>
            ))}

            <button
                disabled={page >= totalPages || loading}
                onClick={() => onChange(page + 1)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
}

/* =========================================
   TRANG QUẢN LÝ NHÂN VIÊN
========================================= */

export default function StaffManagement() {
    const [staffs, setStaffs] = useState([]);
    const [statuses, setStatuses] = useState(ACCOUNT_STATUSES);
    const [staffStatuses, setStaffStatuses] = useState([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const [loading, setLoading] = useState(true);
    const [detailLoading, setDetailLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const [modal, setModal] = useState(null);
    const [selectedStaff, setSelectedStaff] = useState(null);

    const { showToast } = useToast();
    const [loadError, setLoadError] = useState('');

    const notify = useCallback(
        (type, message) => {
            showToast(message, type);
        },
        [showToast],
    );

    const closeModal = useCallback(() => {
        setModal(null);
        setSelectedStaff(null);
    }, []);

    /* GET danh sách nhân viên */

    const fetchStaffs = useCallback(
        async (pageNo = 1, signal) => {
            try {
                setLoading(true);
                setLoadError('');

                const response = await api.get('/admin/staffs', {
                    params: { pageNo },
                    signal,
                });

                const result = response.data;

                const pages = Number(result.total_page) || 0;

                if (pages > 0 && pageNo > pages) {
                    setPage(pages);
                    return;
                }

                setStaffs(Array.isArray(result.data) ? result.data : []);
                console.log(result);
                setTotalPages(pages);
            } catch (error) {
                if (axios.isCancel(error)) return;

                setLoadError(getErrorMessage(error));

                notify('error', 'Không thể tải danh sách nhân viên.');
            } finally {
                if (!signal?.aborted) {
                    setLoading(false);
                }
            }
        },
        [notify],
    );

    /* GET trạng thái tài khoản */

    const fetchStatuses = useCallback(async () => {
        try {
            const response = await api.get('/admin/status/account');

            const data = response.data;

            setStatuses(
                Array.isArray(data) ? data.filter((status) => ACCOUNT_STATUSES.includes(status)) : ACCOUNT_STATUSES,
            );
        } catch (error) {
            notify('error', 'Không thể tải trạng thái tài khoản.');
        }
    }, [notify]);

    useEffect(() => {
        const controller = new AbortController();

        fetchStaffs(page, controller.signal);

        return () => controller.abort();
    }, [page, fetchStaffs]);

    const fetchStaffStatuses = useCallback(async () => {
        try {
            const response = await api.get('/status/');
            const data = response.data?.data;
            if (!Array.isArray(data)) throw new Error('Dữ liệu trạng thái không hợp lệ');
            setStaffStatuses(data.filter((item) => item?.id_status && item?.nameStatus));
        } catch (error) {
            notify('error', 'Không thể tải trạng thái nhân viên: ' + getErrorMessage(error));
        }
    }, [notify]);

    useEffect(() => {
        fetchStatuses();
        fetchStaffStatuses();
    }, [fetchStatuses, fetchStaffStatuses]);

    /* GET chi tiết nhân viên */

    const handleOpenDetail = async (staff, mode) => {
        if (detailLoading) return;

        try {
            setDetailLoading(true);

            const id = staff.idStaff || staff.id_staff || staff.id_user;

            const response = await api.get(`/admin/staff/id=${encodeURIComponent(id)}`);

            const detail = response.data?.data ?? response.data;
            if (!detail || typeof detail !== 'object' || Array.isArray(detail) || !detail.id_user) {
                throw new Error('Dữ liệu chi tiết nhân viên không hợp lệ');
            }
            setSelectedStaff({
                ...staff,
                ...detail,
                idStaff: detail.id_user,
                roleDTOS: getStaffRoles(Array.isArray(detail.roleDTOS) ? detail : staff),
            });

            setModal(mode);
        } catch (error) {
            notify('error', getErrorMessage(error));
        } finally {
            setDetailLoading(false);
        }
    };

    /* DELETE nhân viên */

    const handleDelete = async () => {
        if (!selectedStaff || deleting) return;

        try {
            setDeleting(true);

            const id = selectedStaff.idStaff || selectedStaff.id_staff || selectedStaff.id_user;

            const response = await api.delete(`/admin/staff/id=${encodeURIComponent(id)}`);

            closeModal();

            notify('success', response.data?.message || 'Xóa nhân viên thành công.');

            if (staffs.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                await fetchStaffs(page);
            }
        } catch (error) {
            notify('error', getErrorMessage(error));
        } finally {
            setDeleting(false);
        }
    };

    /* Sau khi thêm hoặc cập nhật */

    const handleSuccess = (message) => {
        const adding = modal === 'add';

        closeModal();
        notify('success', message);

        if (adding && page !== 1) {
            setPage(1);
        } else {
            fetchStaffs(page);
        }
    };

    /* Tìm kiếm và lọc trên trang hiện tại */

    const filteredStaffs = staffs.filter((staff) => {
        const keyword = search.trim().toLowerCase();

        const searchableFields = [
            staff.full_name,
            staff.email,
            staff.phone_number,
            staff.position,
            staff.department,
            staff.id_user,
            staff.idStaff,
            staff.id_staff,
        ];

        const matchesSearch = searchableFields.some((field) =>
            String(field || '')
                .toLowerCase()
                .includes(keyword),
        );

        const matchesStatus = statusFilter === 'ALL' || staff.statusAccount === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="min-h-screen w-full min-w-0 max-w-full bg-slate-50 p-3 font-sans md:p-4">
            {/* HEADER */}

            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
                        <span>Quản trị hệ thống</span>
                        <ChevronRight size={13} />
                        <span>Người dùng</span>
                        <ChevronRight size={13} />
                        <span className="text-orange-600">Nhân viên</span>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Quản lý nhân viên</h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Quản lý hồ sơ, tài khoản và thông tin công việc của nhân viên KingTech.
                    </p>
                </div>

                <button
                    onClick={() => setModal('add')}
                    className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700 active:scale-[0.98]"
                >
                    <UserPlus size={19} />
                    Thêm nhân viên
                </button>
            </div>

            {/* THỐNG KÊ */}

            <StaffStats staffs={staffs} totalPages={totalPages} />

            {/* DANH SÁCH */}

            <div className="mt-4 w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                            <Users size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-slate-900">Danh sách nhân viên</h2>

                            <p className="mt-0.5 text-xs text-slate-500">Theo dõi và quản lý tài khoản nhân viên</p>
                        </div>
                    </div>

                    {/* BỘ LỌC */}

                    <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
                        <div className="relative min-w-0 flex-1">
                            <Search size={19} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Tìm tên, email, số điện thoại..."
                                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-50"
                            />

                            {search && (
                                <button
                                    onClick={() => setSearch('')}
                                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-700"
                                >
                                    <X size={17} />
                                </button>
                            )}
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(event) => setStatusFilter(event.target.value)}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 outline-none focus:border-orange-400"
                        >
                            <option value="ALL">Tất cả trạng thái</option>

                            {statuses.map((status) => (
                                <option key={status} value={status}>
                                    {getStatusLabel(status)}
                                </option>
                            ))}
                        </select>

                        <button
                            disabled={loading}
                            onClick={() => {
                                fetchStaffs(page);
                                fetchStatuses();
                                fetchStaffStatuses();
                            }}
                            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                        >
                            <RefreshCw size={17} className={loading ? 'animate-spin' : ''} />
                            Làm mới
                        </button>
                    </div>

                    <p className="mt-3 text-xs text-slate-400">Tìm kiếm và lọc dữ liệu trên trang hiện tại.</p>
                </div>

                {loadError && (
                    <div className="m-5 flex items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                        <span>{loadError}</span>

                        <button onClick={() => fetchStaffs(page)} className="font-semibold underline">
                            Thử lại
                        </button>
                    </div>
                )}

                {detailLoading && (
                    <div className="flex items-center gap-2 bg-orange-50 px-5 py-3 text-sm text-orange-600">
                        <Loader2 size={16} className="animate-spin" />
                        Đang tải thông tin nhân viên...
                    </div>
                )}

                <StaffTable
                    staffs={filteredStaffs}
                    staffStatuses={staffStatuses}
                    loading={loading}
                    detailLoading={detailLoading}
                    onView={(staff) => handleOpenDetail(staff, 'detail')}
                    onEdit={(staff) => handleOpenDetail(staff, 'edit')}
                    onDelete={(staff) => {
                        setSelectedStaff(staff);
                        setModal('delete');
                    }}
                />

                {/* FOOTER */}

                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row">
                    <p className="text-sm text-slate-500">
                        Hiển thị
                        <span className="mx-1 font-bold text-slate-800">{filteredStaffs.length}</span>
                        nhân viên · Trang {totalPages ? page : 0}/{totalPages}
                    </p>

                    <Pagination page={page} totalPages={totalPages} loading={loading} onChange={setPage} />
                </div>
            </div>

            {/* MODAL THÊM VÀ SỬA */}

            {(modal === 'add' || modal === 'edit') && (
                <StaffFormModal
                    mode={modal}
                    staff={selectedStaff}
                    statuses={statuses}
                    staffStatuses={staffStatuses}
                    onClose={closeModal}
                    onSuccess={handleSuccess}
                    notify={notify}
                />
            )}

            {/* MODAL CHI TIẾT */}

            {modal === 'detail' && selectedStaff && (
                <StaffDetailModal
                    staff={selectedStaff}
                    staffStatuses={staffStatuses}
                    onClose={closeModal}
                    onEdit={(staff) => {
                        setSelectedStaff(staff);
                        setModal('edit');
                    }}
                />
            )}

            {/* MODAL XÓA */}

            {modal === 'delete' && selectedStaff && (
                <StaffConfirmModal
                    staff={selectedStaff}
                    loading={deleting}
                    onClose={closeModal}
                    onConfirm={handleDelete}
                />
            )}
        </div>
    );
}
