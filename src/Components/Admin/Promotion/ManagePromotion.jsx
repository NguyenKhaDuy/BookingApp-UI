import React from 'react';
import useManagePromotion from './useManagePromotion';
import PromotionHeader from './PromotionHeader';
import PromotionStats from './PromotionStats';
import PromotionToolbar from './PromotionToolbar';
import PromotionTable from './PromotionTable';
import PromotionPagination from './PromotionPagination';
import PromotionForm from './PromotionForm';
import DeletePromotionModal from './DeletePromotionModal';
import Modal from './PromotionModal';
import Detail from './PromotionDetail';
import { button } from './promotionUtils';
export default function ManagePromotion() {
    const state = useManagePromotion();
    const { statusError, refresh, modal, busy, close, mutate, options, statusLoading } = state;
    return (
        <div className="min-h-screen w-full min-w-0 max-w-full bg-slate-50 p-4 text-slate-800 md:p-7">
            <PromotionHeader {...state} />
            <PromotionStats {...state} />
            {statusError && (
                <div className="mb-3 flex items-center justify-between gap-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                    <span>Không tải được trạng thái: {statusError}</span>
                    <button className={button} onClick={() => refresh((n) => n + 1)}>
                        Thử lại
                    </button>
                </div>
            )}
            <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <PromotionToolbar {...state} />
                <PromotionTable {...state} />
                <PromotionPagination {...state} />
            </section>
            {modal && (
                <Modal
                    title={
                        {
                            add: 'Thêm khuyến mãi',
                            edit: 'Sửa khuyến mãi',
                            detail: 'Chi tiết khuyến mãi',
                            delete: 'Xác nhận xóa',
                        }[modal.type]
                    }
                    onClose={close}
                    busy={busy}
                    compact={modal.type === 'delete'}
                >
                    {modal.type === 'detail' ? (
                        <Detail item={modal.item} />
                    ) : modal.type === 'delete' ? (
                        <DeletePromotionModal {...state} />
                    ) : (
                        <PromotionForm
                            item={modal.item}
                            busy={busy}
                            onSave={mutate}
                            onClose={close}
                            options={options}
                            statusLoading={statusLoading}
                            statusError={statusError}
                        />
                    )}
                </Modal>
            )}
        </div>
    );
}
