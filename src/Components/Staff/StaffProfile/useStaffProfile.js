import { useContext, useEffect, useRef, useState, useCallback } from 'react';
import { UserContext } from '../../../Context/UserContext';
import { useToast } from '../../../Context/ToastContext.jsx';
import apiClient from '../../../utils/apiClient';
import { toForm, errorText } from './profileUtils';
export default function useStaffProfile() {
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
                const res = await apiClient.get(`/staff/profile/id=${encodeURIComponent(userId)}`, {
                    signal,
                });
                const p = res.data?.data;
                if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('Dữ liệu hồ sơ không hợp lệ');
                setProfile(p);
                setForm(toForm(p));
                setEditing(false);
            } catch (e) {
                if (e.code !== 'ERR_CANCELED' && !signal?.aborted) setError(errorText(e));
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
            const res = await apiClient.put(`/staff/profile`, {
                full_name: form.full_name.trim(),
                email: profile.email,
                gender: form.gender,
                phone_number: form.phone_number.trim(),
                address: form.address.trim(),
                dob: form.dob || null,
                staffId: String(staffId),
            });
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
            const res = await apiClient.put(`/staff/profile/avatar/`, body);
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
    return {
        profile,
        form,
        setForm,
        loading,
        error,
        editing,
        setEditing,
        saving,
        uploading,
        avatarFile,
        setAvatarFile,
        preview,
        fileRef,
        load,
        cancel,
        save,
        chooseAvatar,
        upload,
        busy,
    };
}
