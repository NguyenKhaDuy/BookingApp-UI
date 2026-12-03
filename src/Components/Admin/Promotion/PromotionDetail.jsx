import React from 'react';
import { money } from './promotionUtils';
import Status from './PromotionStatus';

export default function PromotionDetail({ item }) {
    const rows = [
        ['Mã khuyến mãi', item.idPromotion],
        ['Tên', item.name],
        ['Mô tả', item.description],
        ['Mức giảm', `${item.discountValue ?? '—'}%`],
        ['Giảm tối đa', money(item.maxDiscount)],
        ['Đơn tối thiểu', money(item.minOrderValue)],
        ['Số lượng', item.totalQuantity],
        ['Bắt đầu', item.startDate],
        ['Kết thúc', item.endDate],
        ['Trạng thái', <Status value={item.promotionStatus} />],
        ['Ngày tạo', item.created_at],
        ['Cập nhật', item.updated_at],
    ];
    return (
        <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-orange-50 p-6 text-orange-900">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wider">Chương trình ưu đãi</p>
                    <h3 className="mt-2 text-xl font-bold">{item.name}</h3>
                    <div className="mt-2">
                        <Status value={item.promotionStatus} />
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs">Giảm đến</p>
                    <p className="text-5xl font-extrabold">{item.discountValue ?? '—'}%</p>
                </div>
            </div>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {rows.map(([label, value]) => (
                    <div key={label} className="min-w-0 rounded-xl border border-slate-100 bg-slate-50 p-3">
                        <dt className="text-xs text-gray-500">{label}</dt>
                        <dd className="mt-1 break-words text-sm font-medium">{value ?? '—'}</dd>
                    </div>
                ))}
            </dl>
            <h3 className="mb-2 mt-4 text-sm font-semibold">Dịch vụ áp dụng</h3>
            {(item.promotionServiceDTOS || []).map((s) => (
                <div
                    key={s.idPromotionService || s.id_service}
                    className="mb-2 break-words rounded-xl border border-slate-200 p-3 text-sm font-medium"
                >
                    {s.nameService}
                    <div className="text-xs text-gray-500">
                        {s.id_service} · {s.created_at}
                    </div>
                </div>
            ))}
            {!item.promotionServiceDTOS?.length && <p className="text-sm text-gray-500">Không có dữ liệu dịch vụ.</p>}
        </>
    );
}
