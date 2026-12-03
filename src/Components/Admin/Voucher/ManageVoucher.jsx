import React from 'react';
import { btn } from './voucherUtils';
import useManageVoucher from './useManageVoucher';
import VoucherHeader from './VoucherHeader';
import VoucherStats from './VoucherStats';
import VoucherToolbar from './VoucherToolbar';
import VoucherTable from './VoucherTable';
import VoucherPagination from './VoucherPagination';
import ServiceCustomerChart from './ServiceCustomerChart';
import Modal from './VoucherModal';
import Detail from './VoucherDetail';
import SendForm from './SendVoucherForm';
import VoucherForm from './VoucherForm';
import DeleteVoucherModal from './DeleteVoucherModal';
export default function ManageVoucher() {
 const state = useManageVoucher();
 const { statusError, refresh, revision, modal, close, busy, save, statusOptions, statusLoading } = state;
    return (
        <main className="min-h-screen min-w-0 bg-slate-50 p-4 text-slate-800 md:p-7">
            <VoucherHeader {...state} />
            <VoucherStats {...state} />
            {statusError && (
                <div
                    role="alert"
                    className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                    <span>Không tải được trạng thái: {statusError}</span>
                    <button className={btn} onClick={() => refresh((n) => n + 1)}>
                        Thử lại
                    </button>
                </div>
            )}

            <ServiceCustomerChart revision={revision} />
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <VoucherToolbar {...state} />
                <VoucherTable {...state} />
                <VoucherPagination {...state} />
            </section>
            {modal && (
                <Modal
                    title={
                        {
                            add: 'Tạo voucher',
                            edit: 'Cập nhật voucher',
                            detail: 'Chi tiết voucher',
                            send: 'Phân phối voucher',
                            delete: 'Xác nhận xóa',
                        }[modal.type]
                    }
                    subtitle="Quản lý ưu đãi KingTech"
                    close={close}
                    busy={busy}
                >
                    {modal.type === 'detail' ? (
                        <Detail item={modal.item} close={close} />
                    ) : modal.type === 'send' ? (
                        <SendForm item={modal.item} save={save} close={close} busy={busy} />
                    ) : modal.type === 'delete' ? (
                        <DeleteVoucherModal {...state} />
                    ) : (
                        <VoucherForm
                            item={modal.item}
                            save={save}
                            close={close}
                            busy={busy}
                            statusOptions={statusOptions}
                            statusLoading={statusLoading}
                            statusError={statusError}
                        />
                    )}
                </Modal>
            )}
        </main>
    );
}
