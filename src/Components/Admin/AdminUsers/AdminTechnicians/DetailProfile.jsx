import { imageSrc, display, statusStyle, statusText, accountOf } from './technicianUtils.js';
import AccountBadge from './AccountBadge.jsx';

export default function DetailProfile({ data }) {
    return (
        <div className="flex items-center gap-4 border-b pb-5">
            <img
                src={imageSrc(data.avatarBase64)}
                alt="Ảnh kỹ thuật viên"
                className="h-20 w-20 rounded-full border object-cover"
            />
            <div className="min-w-0 flex-1">
                <h2 className="text-xl font-bold text-gray-900">{display(data.full_name)}</h2>
                <p className="break-all text-sm text-gray-600">{display(data.email)}</p>
                <p className="text-sm text-gray-600">{display(data.phone_number)}</p>
                <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(data.status_technician)}`}
                >
                    {statusText(data.status_technician)}
                </span>
                <div className="mt-2">
                    <AccountBadge value={accountOf(data)} />
                </div>
            </div>
        </div>
    );
}
