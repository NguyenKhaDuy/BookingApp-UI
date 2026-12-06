import React from 'react';
import { button, primary } from './promotionUtils';
import usePromotionForm from './usePromotionForm';
import PromotionBasicInfo from './PromotionBasicInfo';
import PromotionDiscountFields from './PromotionDiscountFields';
import PromotionServiceSelector from './PromotionServiceSelector';
export default function PromotionForm(props) {
    const s = usePromotionForm(props);
    const { busy, onClose, options, statusLoading, statusError } = props;
    return (
        <form onSubmit={s.submit} className="space-y-4">
            {s.validation && (
                <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                    {s.validation}
                </p>
            )}
            <fieldset disabled={busy} className="space-y-4">
                <PromotionBasicInfo {...s} />
                <PromotionDiscountFields
                    {...s}
                    options={options}
                    statusLoading={statusLoading}
                    statusError={statusError}
                />
                <PromotionServiceSelector {...s} />
            </fieldset>
            <div className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-200 bg-white p-4">
                <button type="button" disabled={busy} onClick={onClose} className={button}>
                    Hủy
                </button>
                <button
                    type="submit"
                    className={primary}
                    disabled={
                        busy ||
                        statusLoading ||
                        !!statusError ||
                        s.serviceLoading ||
                        !!s.serviceError ||
                        !s.form.name.trim() ||
                        !options.includes(s.form.promotionStatus)
                    }
                >
                    {busy ? 'Đang lưu...' : 'Lưu khuyến mãi'}
                </button>
            </div>
        </form>
    );
}
