import React from 'react';
import Field from './FormField';
import Footer from './FormFooter';
import { input, statuses, money } from './voucherUtils';
import useSendVoucherForm from './useSendVoucherForm';
export default function SendVoucherForm({ item, save, close, busy }) {
 const { types, services, loading, error, form, isServiceCustomer, change, submit } = useSendVoucherForm({ item, save });
    return (
        <form onSubmit={submit} className="space-y-5">
            <div className="rounded-2xl bg-orange-50 p-4 text-orange-800">
                <p className="text-xs">Voucher được phân phối</p>
                <p className="text-xl font-bold">{item.code}</p>
                <p className="text-sm">{item.name}</p>
            </div>
            <fieldset disabled={busy || loading || !!error} className="space-y-4">
                <Field label="Hình thức gửi">
                    <select
                        required
                        className={input}
                        value={form.sendVoucherType}
                        onChange={(e) => change('sendVoucherType', e.target.value)}
                    >
                        <option value="">{loading ? 'Đang tải...' : 'Chọn hình thức gửi'}</option>
                        {types.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                    </select>
                </Field>
                {isServiceCustomer && (
                    <Field label="Dịch vụ (nếu áp dụng)">
                        <select
                            className={input}
                            value={form.serviceId}
                            onChange={(e) => change('serviceId', e.target.value)}
                        >
                            <option value="">Không chọn</option>
                            {services.map((s) => (
                                <option key={s.id_service} value={s.id_service}>
                                    {s.nameService}
                                </option>
                            ))}
                        </select>
                    </Field>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                    {[
                        ['usageLimit', 'Giới hạn sử dụng', 1],
                        ...(isServiceCustomer
                            ? [
                                  ['month', 'Tháng / khoảng tháng theo loại gửi', 1],
                                  ['minValueInvoice', 'Giá trị hóa đơn tối thiểu (₫)', 0],
                              ]
                            : []),
                    ].map(([k, l, min]) => (
                        <Field key={k} label={l}>
                            <input
                                className={input}
                                type="number"
                                min={min}
                                step="1"
                                value={form[k]}
                                onChange={(e) => change(k, e.target.value)}
                            />
                        </Field>
                    ))}
                    <Field label="Thời điểm hết hạn">
                        <input
                            className={input}
                            type="datetime-local"
                            value={form.expiresAt}
                            onChange={(e) => change('expiresAt', e.target.value)}
                        />
                    </Field>
                </div>
                <p className="text-xs text-slate-500">
                    Chỉ nhập các điều kiện phù hợp với hình thức gửi đã chọn. Kiểm tra đối tượng nhận trước khi xác
                    nhận.
                </p>
            </fieldset>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Footer close={close} busy={busy || loading || !!error} label="Xác nhận gửi voucher" />
        </form>
    );
}
