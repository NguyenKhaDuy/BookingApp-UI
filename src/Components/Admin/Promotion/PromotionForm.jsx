import React from 'react';
import { button } from './promotionUtils';
import usePromotionForm from './usePromotionForm';
import PromotionBasicInfo from './PromotionBasicInfo';
import PromotionDiscountFields from './PromotionDiscountFields';
import PromotionServiceSelector from './PromotionServiceSelector';
export default function PromotionForm(props) {
    const { busy, onClose, options, statusLoading, statusError } = props;
    const state = usePromotionForm(props);
    const { validation, submit, serviceLoading, serviceError, form } = state;
    return (
        <form onSubmit={submit} className="space-y-5">
            {validation && (
                <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                    {validation}
                </p>
            )}
            <fieldset disabled={busy} className="space-y-5">
                <PromotionBasicInfo {...state} />
                <PromotionDiscountFields {...state} {...props} />
                <PromotionServiceSelector {...state} />
            </fieldset>
            <div className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-100 bg-white py-4">
                <button type="button" disabled={busy} onClick={onClose} className={button}>
                    Hủy
                </button>
                <button
                    disabled={
                        busy ||
                        statusLoading ||
                        !!statusError ||
                        serviceLoading ||
                        !!serviceError ||
                        !form.name.trim() ||
                        !options.includes(form.promotionStatus)
                    }
                    className={`${button} border-orange-500 bg-orange-500 text-white`}
                >
                    {busy ? 'Đang lưu...' : 'Lưu khuyến mãi'}
                </button>
            </div>
        </form>
    );
}
