import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useNotificationTypeManager from './useNotificationTypeManager';
import NotificationTypeHeader from './NotificationTypeHeader';
import NotificationTypeTable from './NotificationTypeTable';
import NotificationTypeFormModal from './NotificationTypeFormModal';
import DeleteNotificationTypeModal from './DeleteNotificationTypeModal';

export default function NotificationTypeManager() {
    const state = useNotificationTypeManager();
    return (
        <div className="space-y-6 p-6">
            <NotificationTypeHeader {...state} />
            <NotificationTypeTable {...state} />
            {state.modalOpen && <NotificationTypeFormModal {...state} />}
            {state.confirmDelete.open && <DeleteNotificationTypeModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
