import React from 'react';
import CustomerHeader from './CustomerHeader';
import CustomerStats from './CustomerStats';
import CustomerToolbar from './CustomerToolbar';
import CustomerError from './CustomerError';
import CustomerTable from './CustomerTable';
import CustomerPagination from './CustomerPagination';
import CustomerDetailModal from './CustomerDetailModal';
import useStaffCustomer from './useStaffCustomer';
export default function StaffCustomer() {
    const state = useStaffCustomer();
    return (
        <div className="min-h-screen w-full min-w-0 max-w-full bg-slate-50 p-3 font-sans sm:p-5">
            <CustomerHeader />
            <CustomerStats {...state} />
            <section className="mt-5 min-w-0 max-w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <CustomerToolbar {...state} />
                {state.error && <CustomerError {...state} />}
                <CustomerTable {...state} />
                <CustomerPagination {...state} />
            </section>
            {state.selected && (
                <CustomerDetailModal
                    detail={state.detail}
                    loading={state.loadingDetail}
                    error={state.detailError}
                    onClose={state.closeDetail}
                />
            )}
        </div>
    );
}
