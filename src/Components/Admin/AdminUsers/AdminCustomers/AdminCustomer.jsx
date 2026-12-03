import CustomerHeader from './CustomerHeader.jsx';
import CustomerStats from './CustomerStats.jsx';
import CustomerToolbar from './CustomerToolbar.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import CustomerTable from './CustomerTable.jsx';
import CustomerPagination from './CustomerPagination.jsx';
import UpdateStatusModal from './UpdateStatusModal.jsx';
import DetailModal from './DetailModal.jsx';
import useAdminCustomer from './useAdminCustomer.js';

export default function AdminCustomer() {
    const state = useAdminCustomer();
    return (
        <div className="min-h-screen w-full min-w-0 max-w-full bg-slate-50 p-3 font-sans sm:p-5">
            <CustomerHeader />
            <CustomerStats {...state} />
            <section className="mt-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <CustomerToolbar {...state} />
                <ErrorMessage {...state} />
                <CustomerTable {...state} />
                <CustomerPagination {...state} />
            </section>
            {state.statusTarget && <UpdateStatusModal {...state} />}
            {state.selected && (
                <DetailModal
                    detail={state.detail}
                    loading={state.loadingDetail}
                    error={state.detailError}
                    onClose={state.closeDetail}
                />
            )}
        </div>
    );
}
