import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    User,
    Mail,
    Phone,
    Lock,
    MapPin,
    Eye,
    EyeOff,
    ArrowLeft,
} from 'lucide-react';

import logo from '../../../assets/logo.png';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import apiClient from '../../../utils/apiClient';

export default function RegisterForm({ onRegisterSuccess }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [form, setForm] = useState({
        full_name: '',
        email: '',
        phone_number: '',
        address: '',
        password: '',
        confirmPassword: '',
        dob: '',
        gender: 'MALE',
    });

    /* HANDLE CHANGE */
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError('');
    };

    /* VALIDATE FORM */
    const validateForm = () => {
        if (
            !form.full_name.trim() ||
            !form.email.trim() ||
            !form.phone_number.trim() ||
            !form.address.trim() ||
            !form.password ||
            !form.confirmPassword ||
            !form.dob
        ) {
            return 'Vui lòng nhập đầy đủ thông tin';
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            return 'Email không đúng định dạng';
        }

        if (form.password !== form.confirmPassword) {
            return 'Mật khẩu xác nhận không khớp';
        }

        return null;
    };

    /* REGISTER */
    const handleRegister = async () => {
        if (loading) return;

        setError('');

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        const payload = {
            full_name: form.full_name.trim(),
            email: form.email.trim(),
            phone_number: form.phone_number.trim(),
            address: form.address.trim(),
            password: form.password,
            dob: form.dob,
            gender: form.gender,
        };

        try {
            setLoading(true);

            await apiClient.post('/register/', payload);

            // Chuyển sang màn hình xác thực OTP
            onRegisterSuccess(payload.email);
        } catch (err) {
            const responseData = err.response?.data;

            const message =
                typeof responseData === 'string'
                    ? responseData
                    : responseData?.message;

            setError(
                message ||
                    'Đăng ký thất bại. Vui lòng thử lại.',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* HEADER */}
            <div className="text-center mb-6">
                <img
                    src={logo}
                    className="w-20 h-20 mx-auto"
                    alt="Logo"
                />

                <h1 className="text-2xl font-bold mt-4">
                    Đăng ký
                </h1>
            </div>

            <div className="space-y-4">
                {/* HỌ TÊN */}
                <Input
                    icon={User}
                    name="full_name"
                    placeholder="Họ tên"
                    value={form.full_name}
                    onChange={handleChange}
                    disabled={loading}
                />

                {/* EMAIL */}
                <Input
                    icon={Mail}
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={loading}
                />

                {/* SỐ ĐIỆN THOẠI */}
                <Input
                    icon={Phone}
                    type="tel"
                    name="phone_number"
                    placeholder="SĐT"
                    value={form.phone_number}
                    onChange={handleChange}
                    disabled={loading}
                />

                {/* ĐỊA CHỈ */}
                <Input
                    icon={MapPin}
                    name="address"
                    placeholder="Địa chỉ"
                    value={form.address}
                    onChange={handleChange}
                    disabled={loading}
                />

                {/* NGÀY SINH */}
                <input
                    type="date"
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                    disabled={loading}
                    className="
                        w-full
                        border
                        border-gray-300
                        p-3
                        rounded-lg
                        outline-none
                        transition
                        focus:border-orange-500
                        focus:ring-2
                        focus:ring-orange-200
                        disabled:bg-gray-100
                    "
                />

                {/* GIỚI TÍNH */}
                <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    disabled={loading}
                    className="
                        w-full
                        border
                        border-gray-300
                        p-3
                        rounded-lg
                        outline-none
                        transition
                        focus:border-orange-500
                        focus:ring-2
                        focus:ring-orange-200
                        disabled:bg-gray-100
                    "
                >
                    <option value="MALE">Nam</option>
                    <option value="FEMALE">Nữ</option>
                </select>

                {/* MẬT KHẨU */}
                <PasswordInput
                    name="password"
                    placeholder="Mật khẩu"
                    value={form.password}
                    onChange={handleChange}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    disabled={loading}
                />

                {/* XÁC NHẬN MẬT KHẨU */}
                <PasswordInput
                    name="confirmPassword"
                    placeholder="Xác nhận mật khẩu"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    showPassword={showConfirmPassword}
                    setShowPassword={setShowConfirmPassword}
                    disabled={loading}
                />

                {/* ERROR */}
                {error && (
                    <p className="text-red-500 text-sm">
                        {error}
                    </p>
                )}

                {/* REGISTER BUTTON */}
                <button
                    type="button"
                    onClick={handleRegister}
                    disabled={loading}
                    className="
                        w-full
                        bg-gradient-to-r
                        from-orange-500
                        to-orange-600
                        hover:from-orange-600
                        hover:to-orange-700
                        text-white
                        py-3
                        rounded-lg
                        font-semibold
                        transition
                        disabled:opacity-60
                        disabled:cursor-not-allowed
                    "
                >
                    {loading ? 'Đang xử lý...' : 'Đăng ký'}
                </button>

                {/* BACK TO LOGIN */}
                <Link
                    to="/login"
                    onClick={(e) => {
                        if (loading) {
                            e.preventDefault();
                            return;
                        }

                        onRegisterSuccess(null);
                    }}
                    className="
                        w-full
                        flex
                        items-center
                        justify-center
                        gap-2
                        text-gray-600
                        hover:text-orange-500
                        transition
                        py-2
                    "
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Quay lại đăng nhập</span>
                </Link>
            </div>

            <LoadingOverlay show={loading} />
        </div>
    );
}

/* INPUT */
function Input({ icon: Icon, ...props }) {
    return (
        <div className="relative">
            <Icon
                className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    w-5
                    h-5
                "
            />

            <input
                {...props}
                className="
                    w-full
                    p-3
                    pl-10
                    pr-4
                    border
                    border-gray-300
                    rounded-lg
                    outline-none
                    transition
                    focus:border-orange-500
                    focus:ring-2
                    focus:ring-orange-200
                    disabled:bg-gray-100
                "
            />
        </div>
    );
}

/* PASSWORD INPUT */
function PasswordInput({
    name,
    placeholder,
    value,
    onChange,
    showPassword,
    setShowPassword,
    disabled,
}) {
    return (
        <div className="relative">
            <Lock
                className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    w-5
                    h-5
                "
            />

            <input
                type={showPassword ? 'text' : 'password'}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                className="
                    w-full
                    p-3
                    pl-10
                    pr-12
                    border
                    border-gray-300
                    rounded-lg
                    outline-none
                    transition
                    focus:border-orange-500
                    focus:ring-2
                    focus:ring-orange-200
                    disabled:bg-gray-100
                "
            />

            <button
                type="button"
                disabled={disabled}
                aria-label={
                    showPassword
                        ? 'Ẩn mật khẩu'
                        : 'Hiện mật khẩu'
                }
                onClick={() => setShowPassword(!showPassword)}
                className="
                    absolute
                    right-3
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                    hover:text-orange-500
                    transition
                "
            >
                {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                ) : (
                    <Eye className="w-5 h-5" />
                )}
            </button>
        </div>
    );
}