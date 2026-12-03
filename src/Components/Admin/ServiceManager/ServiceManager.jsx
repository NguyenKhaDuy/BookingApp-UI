import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useServiceManager from './useServiceManager';
import ServiceHeader from './ServiceHeader';
import ServiceTable from './ServiceTable';
import ServicePagination from './ServicePagination';
import ServiceFormModal from './ServiceFormModal';
import DeleteServiceModal from './DeleteServiceModal';
export default function ServiceManager() {
    const state = useServiceManager();
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">
                <ServiceHeader {...state} />
                <ServiceTable {...state} />
                <ServicePagination {...state} />
            </div>
            {state.modalOpen && <ServiceFormModal {...state} />}
            {state.confirmOpen && <DeleteServiceModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
