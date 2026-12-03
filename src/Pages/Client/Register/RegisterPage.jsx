import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import RegisterForm from '../../../Components/Client/RegisterForm/RegisterForm';
import OtpForm from '../../../Components/Client/OtpForm/OtpForm';
import { useToast } from '../../../Context/ToastContext';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import apiClient from '../../../utils/apiClient';

export default function Register() {
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');

    const { showToast } = useToast();
    const navigate = useNavigate();

    /* REGISTER SUCCESS */
    const onRegisterSuccess = (userEmail) => {
        const normalizedEmail = userEmail?.trim();

        if (!normalizedEmail) {
            showToast('Không tìm thấy thông tin email', 'error');
            return;
        }

        setEmail(normalizedEmail);
        setStep(2);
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
            showToast('Không tìm thấy thông tin email', 'error');
            setStep(1);
            return;
        }

        try {
            setLoading(true);

            const payload = {
                otp: otpValue,
                email,
                type: 'REGISTER',
            };

            await apiClient.post('/verify-otp/', payload);

            showToast('Đăng ký thành công!', 'success');

            setEmail('');
            setStep(1);

            navigate('/login', {
                replace: true,
            });
        } catch (error) {
            console.error(
                'Lỗi xác thực OTP:',
                error.response?.data || error,
            );

            showToast(
                error.response?.data?.message ||
                    'OTP không chính xác hoặc đã hết hạn',
                'error',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
                {/* STEP 1: REGISTER */}
                {step === 1 && (
                    <RegisterForm
                        onRegisterSuccess={onRegisterSuccess}
                    />
                )}

                {/* STEP 2: VERIFY OTP */}
                {step === 2 && (
                    <OtpForm
                        email={email}
                        onVerify={verifyOtp}
                    />
                )}
            </div>

            {/* LOADING */}
            <LoadingOverlay show={loading} />
        </div>
    );
}