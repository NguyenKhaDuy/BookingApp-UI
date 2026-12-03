import React from 'react';
import { input, fields, statuses } from './promotionUtils';

export default function PromotionDiscountFields({ form, change, options, statusLoading, statusError }) {
    return (
        <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">02 · Ưu đãi và thời gian áp dụng</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fields.map(([key, label, min, max]) => (
                    <label key={key} className="min-w-0 text-sm">
                        {label}
                        <input
                            required
                            type="number"
                            step="1"
                            min={min}
                            max={max}
                            className={input}
                            value={form[key]}
                            onChange={(e) => change(key, e.target.value)}
                        />
                    </label>
                ))}
                <label className="min-w-0 text-sm">
                    Ngày bắt đầu
                    <input
                        required
                        type="date"
                        className={input}
                        value={form.startDate}
                        onChange={(e) => change('startDate', e.target.value)}
                    />
                </label>
                <label className="min-w-0 text-sm">
                    Ngày kết thúc
                    <input
                        required
                        type="date"
                        min={form.startDate}
                        className={input}
                        value={form.endDate}
                        onChange={(e) => change('endDate', e.target.value)}
                    />
                </label>
            </div>
            <label className="block text-sm">
                Trạng thái
                <select
                    className={input}
                    required
                    disabled={statusLoading || !!statusError}
                    value={form.promotionStatus}
                    onChange={(e) => change('promotionStatus', e.target.value)}
                >
                    <option value="" disabled>
                        {statusLoading ? 'Đang tải trạng thái...' : 'Chọn trạng thái'}
                    </option>
                    {options.map((s) => (
                        <option key={s} value={s}>
                            {statuses[s] || s}
                        </option>
                    ))}
                </select>
            </label>
            {statusError && <p className="text-sm text-red-600">{statusError}</p>}
        </div>
    );
}
