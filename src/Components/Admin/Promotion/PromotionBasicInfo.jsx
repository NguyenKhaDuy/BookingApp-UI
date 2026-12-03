import React from 'react';
import { input } from './promotionUtils';

export default function PromotionBasicInfo({ form, change }) {
    return (
        <div className="space-y-4 rounded-2xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">01 · Thông tin chương trình</h3>
            <label className="block text-sm">
                Tên khuyến mãi
                <input required className={input} value={form.name} onChange={(e) => change('name', e.target.value)} />
            </label>
            <label className="block text-sm">
                Mô tả
                <textarea
                    rows={2}
                    className={input}
                    value={form.description}
                    onChange={(e) => change('description', e.target.value)}
                />
            </label>
        </div>
    );
}
