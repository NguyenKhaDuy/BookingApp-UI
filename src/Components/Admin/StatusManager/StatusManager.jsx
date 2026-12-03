import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useStatusManager from './useStatusManager';
import StatusHeader from './StatusHeader';
import StatusTable from './StatusTable';
import StatusPagination from './StatusPagination';
import StatusFormModal from './StatusFormModal';
import DeleteStatusModal from './DeleteStatusModal';

export default function StatusManager() {
    const state = useStatusManager();
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow">
                <StatusHeader {...state} />
                <StatusTable {...state} />
                <StatusPagination {...state} />
            </div>
            {state.modalOpen && <StatusFormModal {...state} />}
            {state.confirmOpen && <DeleteStatusModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
