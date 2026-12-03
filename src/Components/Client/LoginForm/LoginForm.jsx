import { useState, useContext } from 'react';
import axios from 'axios';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../../../Context/UserContext';
import { useToast } from '../../../Context/ToastContext';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import { API_BASE_URL, API_URL_GG } from '../../../utils/api.js';

let stompClient = null;

export default function LoginForm() {
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { showToast } = useToast();
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);

    const [form, setForm] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        try {
            setLoading(true);

            const res = await axios.post(
                `${API_BASE_URL}/login/`,
                form,
                {
                    withCredentials: true,
                }
            );

            const roles = res.data.roles || [];

            let redirectPath;

            // ADMIN
            if (roles.includes('ADMIN')) {
                redirectPath = '/admin/home';
            }

            // STAFF
            else if (roles.includes('STAFF')) {
                redirectPath = '/staff/home';
            }

            // TECHNICIAN
            else if (roles.includes('TECHNICIAN')) {
                redirectPath = '/technician/home';
            }

            // CUSTOMER
            else if (roles.includes('CUSTOMER')) {
                redirectPath = '/';
            }

            // Không xác định được quyền
            else {
                showToast(
                    'Tài khoản chưa được cấp quyền truy cập.',
                    'error'
                );
                return;
            }

            // Lưu thông tin người dùng
            localStorage.setItem(
                'user',
                JSON.stringify(res.data)
            );

            setUser(res.data);

            showToast('Đăng nhập thành công', 'success');

            navigate(redirectPath, {
                replace: true,
            });

        } catch (error) {
            showToast(
                error.response?.data?.message ||
                    'Sai email hoặc mật khẩu',
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        window.location.href =
            `${API_URL_GG}/oauth2/authorization/google`;
    };

    return (
        <form
            className="w-full space-y-5"
            onSubmit={handleSubmit}
        >
            {/* Email */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                    Email
                </label>

                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Nhập email của bạn"
                        className="w-full rounded-lg border bg-white py-3 pl-10 pr-4 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-300"
                        required
                    />
                </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">
                    Mật khẩu
                </label>

                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Nhập mật khẩu"
                        className="w-full rounded-lg border bg-white py-3 pl-10 pr-12 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-300"
                        required
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(!showPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600"
                        tabIndex={-1}
                    >
                        {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                        ) : (
                            <Eye className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>

            {/* Quên mật khẩu */}
            <div className="flex justify-end">
                <Link
                    to="/forgot-password"
                    className="text-sm font-semibold text-orange-500 hover:underline"
                >
                    Quên mật khẩu?
                </Link>
            </div>

            {/* Đăng nhập */}
            <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-3 text-lg font-semibold text-white transition hover:from-orange-600 hover:to-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-300" />

                <span className="text-sm text-gray-500">
                    hoặc
                </span>

                <div className="h-px flex-1 bg-gray-300" />
            </div>

            {/* Google Login */}
            <button
                type="button"
                disabled={loading}
                onClick={handleGoogleLogin}
                className="flex w-full items-center justify-center gap-3 rounded-xl border py-3 transition hover:bg-gray-50 disabled:opacity-60"
            >
                <img
                    src="https://developers.google.com/identity/images/g-logo.png"
                    alt="Google"
                    className="h-5 w-5"
                />

                <span className="font-medium">
                    Đăng nhập bằng Google
                </span>
            </button>

            {/* Đăng ký */}
            <p className="text-center text-sm text-gray-600">
                Chưa có tài khoản?{' '}

                <Link
                    to="/register"
                    className="font-semibold text-orange-500 hover:underline"
                >
                    Đăng ký ngay
                </Link>
            </p>

            <LoadingOverlay show={loading} />
        </form>
    );
}

export { stompClient };