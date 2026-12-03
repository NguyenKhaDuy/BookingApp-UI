import avatarDefault from '../../../assets/default-avatar.jpg';
export const money = (value) => (value == null ? 'Chưa có dữ liệu' : `${Number(value).toLocaleString('vi-VN')} ₫`);
export const display = (value) =>
    value === null || value === undefined || value === '' ? 'Chưa cập nhật' : String(value);
export const imageSrc = (value) =>
    !value ? avatarDefault : value.startsWith('data:image') ? value : `data:image/jpeg;base64,${value}`;
export const statusText = (value) =>
    ({
        ONLINE: 'Đang trực tuyến',
        OFFLINE: 'Ngoại tuyến',
        ACTIVE: 'Đang hoạt động',
        INACTIVE: 'Ngừng hoạt động',
        BUSY: 'Đang bận',
        AVAILABLE: 'Sẵn sàng',
    })[String(value || '').toUpperCase()] || display(value);
export const statusStyle = (value) =>
    ['ONLINE', 'ACTIVE', 'AVAILABLE'].includes(String(value || '').toUpperCase())
        ? 'bg-green-100 text-green-700'
        : ['OFFLINE', 'INACTIVE'].includes(String(value || '').toUpperCase())
          ? 'bg-gray-100 text-gray-600'
          : 'bg-amber-100 text-amber-700';

export const ACCOUNT = {
    ACTIVE: ['Đang hoạt động', 'bg-emerald-50 text-emerald-700'],
    INACTIVE: ['Không hoạt động', 'bg-slate-100 text-slate-600'],
    LOCKED: ['Bị khóa', 'bg-red-50 text-red-700'],
    SUSPENDED: ['Tạm dừng', 'bg-amber-50 text-amber-700'],
};
export const accountOf = (t) => String(t?.statusAccount ?? t?.status_account ?? '').toUpperCase();
