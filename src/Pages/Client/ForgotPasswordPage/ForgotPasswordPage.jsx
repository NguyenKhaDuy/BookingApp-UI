import React, { useState } from 'react';
import ForgotEmailForm from '../../../Components/Client/ForgotEmailForm/ForgotEmailForm';
import OtpForm from '../../../Components/Client/OtpForm/OtpForm';
import ResetPasswordForm from '../../../Components/Client/ResetPasswordForm/ResetPasswordForm';
import { useToast } from '../../../Context/ToastContext';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import { useNavigate } from 'react-router-dom';
import apiClient from '../../../utils/apiClient';

export default function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const { showToast } = useToast();
    const navigate = useNavigate();

    /* SEND OTP */
    const sendOtp = async (userEmail) => {
        if (loading) return;

        const normalizedEmail = userEmail?.trim();

        if (!normalizedEmail) {
            showToast('Vui lòng nhập email', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            showToast('Email không hợp lệ', 'error');
            return;
        }

        try {
            setLoading(true);

            await apiClient.post(
                '/forgotpassword/send-otp/',
                {},
                {
                    params: {
                        email: normalizedEmail,
                    },
                },
            );

            setEmail(normalizedEmail);

            showToast(
                'Mã OTP đã gửi về email của bạn!',
                'success',
            );

            setStep(2);
        } catch (error) {
            console.error(
                'Lỗi gửi OTP:',
                error.response?.data || error,
            );

            showToast(
                error.response?.data?.message ||
                    'Không gửi được OTP',
                'error',
            );
        } finally {
            setLoading(false);
        }
    };

    /* VERIFY OTP */
    const verifyOtp = async (otp) => {
        if (loading) return;

        const otpValue = String(otp ?? '').trim();

        if (!/^\d{6}$/.test(otpValue)) {
            showToast('OTP phải có 6 chữ số', 'error');
            return;
        }

        if (!email) {
            showToast(
                'Không tìm thấy thông tin email',
                'error',
            );

            setStep(1);
            return;
        }

        try {
            setLoading(true);

            const payload = {
                otp: otpValue,
                email,
                type: 'FORGOT_PASSWORD',
            };

            await apiClient.post(
                '/verify-otp/',
                payload,
            );

            showToast(
                'Xác thực thành công!',
                'success',
            );

            setStep(3);
        } catch (error) {
            console.error(
                'Lỗi xác thực OTP:',
                error.response?.data || error,
            );

            showToast(
                error.response?.data?.message ||
                    'OTP không đúng hoặc đã hết hạn',
                'error',
            );
        } finally {
            setLoading(false);
        }
    };

    /* RESET PASSWORD */
    const resetPassword = async (newPassword) => {
        if (loading) return;

        if (step !== 3 || !email) {
            showToast(
                'Vui lòng xác thực OTP trước',
                'error',
            );
            return;
        }

        if (!newPassword || !newPassword.trim()) {
            showToast(
                'Vui lòng nhập mật khẩu mới',
                'error',
            );
            return;
        }

        try {
            setLoading(true);

            const payload = {
                email,
                password: newPassword,
            };

            await apiClient.post(
                '/forgotpassword/',
                payload,
            );

            showToast(
                'Đổi mật khẩu thành công!',
                'success',
            );

            setEmail('');
            setStep(1);

            navigate('/login', {
                replace: true,
            });
        } catch (error) {
            console.error(
                'Lỗi đặt lại mật khẩu:',
                error.response?.data || error,
            );

            showToast(
                error.response?.data?.message ||
                    'Không đổi được mật khẩu',
                'error',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
                {/* STEP 1: SEND OTP */}
                {step === 1 && (
                    <ForgotEmailForm
                        onSendOtp={sendOtp}
                    />
                )}

                {/* STEP 2: VERIFY OTP */}
                {step === 2 && (
                    <OtpForm
                        email={email}
                        onVerify={verifyOtp}
                    />
                )}

                {/* STEP 3: RESET PASSWORD */}
                {step === 3 && (
                    <ResetPasswordForm
                        onReset={resetPassword}
                    />
                )}
            </div>

            {/* LOADING */}
            <LoadingOverlay show={loading} />
        </div>
    );
}