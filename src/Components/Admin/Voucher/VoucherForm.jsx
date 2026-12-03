import React from 'react';
import Field from './FormField';
import Footer from './FormFooter';
import { input, statuses, money } from './voucherUtils';
import useVoucherForm from './useVoucherForm';
export default function VoucherForm({ item, save, close, busy, statusOptions, statusLoading, statusError }) {
 const { form, promotions, loading, error, validation, change, selected, submit } = useVoucherForm({ item, save, statusOptions, statusLoading, statusError });
    return (
        <form onSubmit={submit} className="space-y-5">
            <fieldset disabled={busy || loading || !!error} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Mã voucher">
                        <input
                            className={input}
                            required
                            value={form.code}
                            onChange={(e) => change('code', e.target.value)}
                            placeholder="KINGTECH20"
                        />
                    </Field>
                    <Field label="Trạng thái">
                        <select
                            required
                            disabled={statusLoading || !!statusError}
                            className={input}
                            value={form.status}
                            onChange={(e) => change('status', e.target.value)}
                        >
                            <option value="" disabled>
                                {statusLoading ? 'Đang tải trạng thái...' : 'Chọn trạng thái'}
                            </option>
                            {statusOptions.map((k) => (
                                <option key={k} value={k}>
                                    {statuses[k]?.[0] || k}
                                </option>
                            ))}
                        </select>
                    </Field>
                    <Field label="Số lượt sử dụng tối đa">
                        <input
                            className={input}
                            required
                            type="number"
                            min="1"
                            step="1"
                            value={form.maxUsage}
                            onChange={(e) => change('maxUsage', e.target.value)}
                        />
                    </Field>
                    <Field label="Số lượt đã sử dụng">
                        <input
                            className={input}
                            required
                            type="number"
                            min="0"
                            max={form.maxUsage}
                            step="1"
                            value={form.usedCount}
                            onChange={(e) => change('usedCount', e.target.value)}
                        />
                    </Field>
                </div>
                <Field label="Chương trình khuyến mãi">
                    <select
                        required
                        className={input}
                        value={form.promotionId}
                        onChange={(e) => change('promotionId', e.target.value)}
                    >
                        <option value="">{loading ? 'Đang tải...' : 'Chọn chương trình'}</option>
                        {item?.idPromotion && !promotions.some((p) => p.idPromotion === item.idPromotion) && (
                            <option value={item.idPromotion}>{item.name || item.idPromotion}</option>
                        )}
                        {promotions.map((p) => (
                            <option key={p.idPromotion} value={p.idPromotion}>
                                {p.name} — {p.discountValue}%
                            </option>
                        ))}
                    </select>
                </Field>
                {selected && (
                    <div className="rounded-2xl bg-orange-50 p-4">
                        <p className="font-bold text-orange-700">
                            Giảm {selected.discountValue}% · {selected.name}
                        </p>
                        <p className="mt-2 text-sm text-slate-600">
                            Tối đa {money(selected.maxDiscount)} · Đơn từ {money(selected.minOrderValue)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            {selected.startDate} – {selected.endDate}
                        </p>
                    </div>
                )}
            </fieldset>
            {(error || validation || statusError) && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error || validation || statusError}</p>
            )}
            <Footer
                close={close}
                busy={busy}
                disabled={loading || !!error || statusLoading || !!statusError || !statusOptions.includes(form.status)}
                label={item ? 'Lưu thay đổi' : 'Tạo voucher'}
            />
        </form>
    );
}
