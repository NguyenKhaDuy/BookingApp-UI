import React from 'react';
import InfoItem from './InfoItem.jsx';
import { formatTime } from '../../../utils/formatDate';
export default function RequestInformation({ detail }) {
    return (
        <div className="grid grid-cols-2 gap-5">
            <InfoItem label="Khách hàng" value={detail.customer?.full_name} />
            <InfoItem label="Số điện thoại" value={detail.customer?.phone_number} />
            <InfoItem label="Dịch vụ" value={detail.name_service} />
            <InfoItem
                label="Trạng thái"
                value={
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-600">
                        {detail.status_code}
                    </span>
                }
            />
            <InfoItem label="Kỹ thuật viên" value={detail.technicicanDTO?.full_name || 'Chưa gán'} />

            <InfoItem label="SĐT kỹ thuật" value={detail.technicicanDTO?.phone_number || 'Chưa có'} />

            <InfoItem label="Email kỹ thuật" value={detail.technicicanDTO?.email || 'Chưa có'} />

            <InfoItem label="Thời gian hẹn" value={`${detail.scheduled_date} ${formatTime(detail.scheduled_time)}`} />
        </div>
    );
}
