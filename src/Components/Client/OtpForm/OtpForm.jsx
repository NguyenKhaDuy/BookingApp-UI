import { useEffect, useRef, useState } from 'react';
import { useToast } from '../../../Context/ToastContext';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import apiClient from '../../../utils/apiClient';

export default function OtpForm({ email, onVerify }) {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(300);
    const [loading, setLoading] = useState(false);

    const inputRefs = useRef([]);
    const { showToast } = useToast();

    useEffect(() => {
        if (timer <= 0) return;

        const interval = setTimeout(() => {
            setTimer((t) => Math.max(t - 1, 0));
        }, 1000);

        return () => clearTimeout(interval);
    }, [timer]);

    const formatTime = () => {
        const m = Math.floor(timer / 60);
        const s = timer % 60;

        return `${m}:${String(s).padStart(2, '0')}`;
    };

    const handleChange = (v, index) => {
        if (!/^\d?$/.test(v)) return;

        const newOtp = [...otp];
        newOtp[index] = v;

        setOtp(newOtp);

        if (v && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (e.key === 'Enter') {
            handleVerify();
        }
    };

    const resendOtp = async () => {
        if (timer > 0 || loading) return;

        try {
            setLoading(true);

            const res = await apiClient.post('/resend-otp/', {});

            setTimer(300);
            setOtp(['', '', '', '', '', '']);

            inputRefs.current[0]?.focus();

            showToast(
                res.data?.message || 'Gửi lại mã OTP thành công',
                'success',
            );
        } catch (error) {
            showToast(
                error.response?.data?.message || 'Gửi OTP thất bại',
                'error',
            );
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = () => {
        if (loading) return;

        const otpCode = otp.join('');

        if (!/^\d{6}$/.test(otpCode)) {
            showToast('Vui lòng nhập đầy đủ 6 số OTP', 'error');
            return;
        }

        if (timer <= 0) {
            showToast('Mã OTP đã hết hạn. Vui lòng gửi lại mã', 'error');
            return;
        }

        onVerify(otpCode);
    };

    return (
        <div className="w-full max-w-md mx-auto text-center">
            <h2 className="text-xl font-semibold mb-2">
                Xác thực OTP
            </h2>

            <p className="text-gray-600 mb-4">
                Mã OTP đã gửi đến <b>{email}</b>
            </p>

            {/* OTP GRID */}
            <div className="flex justify-between gap-2 mt-4">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => {
                            inputRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        disabled={loading}
                        onChange={(e) =>
                            handleChange(e.target.value, index)
                        }
                        onKeyDown={(e) =>
                            handleKeyDown(e, index)
                        }
                        className="
                            w-12 h-12 md:w-14 md:h-14
                            text-xl font-semibold
                            text-center bg-white border
                            rounded-xl shadow-sm
                            focus:border-orange-500
                            focus:ring-2 focus:ring-orange-300
                            transition outline-none
                        "
                    />
                ))}
            </div>

            {/* VERIFY */}
            <button
                onClick={handleVerify}
                disabled={
                    loading ||
                    timer <= 0 ||
                    otp.join('').length !== 6
                }
                className="
                    w-full bg-orange-500 text-white
                    py-3 rounded-xl mt-6
                    font-semibold text-lg shadow-md
                    hover:bg-orange-600 transition
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                "
            >
                Xác nhận
            </button>

            {/* RESEND OTP BUTTON */}
            <div className="mt-4 flex flex-col items-center text-sm">
                <p className="text-gray-600 mb-1">
                    {timer > 0
                        ? `Gửi lại mã sau: ${formatTime()}`
                        : 'Bạn chưa nhận được mã?'}
                </p>

                <button
                    onClick={resendOtp}
                    disabled={timer > 0 || loading}
                    className={`
                        px-4 py-2 rounded-lg
                        font-medium transition
                        ${
                            timer > 0 || loading
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                : 'bg-orange-500 text-white hover:bg-orange-600 shadow-md'
                        }
                    `}
                >
                    {loading ? 'Đang gửi...' : 'Gửi lại mã OTP'}
                </button>
            </div>

            <LoadingOverlay show={loading} />
        </div>
    );
}