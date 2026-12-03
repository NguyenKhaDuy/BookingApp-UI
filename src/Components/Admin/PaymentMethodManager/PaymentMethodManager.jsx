import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import usePaymentMethodManager from './usePaymentMethodManager';
import PaymentMethodHeader from './PaymentMethodHeader';
import PaymentMethodTable from './PaymentMethodTable';
import PaymentMethodPagination from './PaymentMethodPagination';
import PaymentMethodFormModal from './PaymentMethodFormModal';
import DeletePaymentMethodModal from './DeletePaymentMethodModal';

export default function PaymentMethodManager() {
    const state = usePaymentMethodManager();
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow">
                <PaymentMethodHeader {...state} />
                <PaymentMethodTable {...state} />
                <PaymentMethodPagination {...state} />
            </div>
            {state.modalOpen && <PaymentMethodFormModal {...state} />}
            {state.confirmOpen && <DeletePaymentMethodModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
