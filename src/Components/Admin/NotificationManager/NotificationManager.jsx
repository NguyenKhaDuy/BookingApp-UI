import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useNotificationManager from './useNotificationManager.js';
import NotificationHeader from './NotificationHeader.jsx';
import NotificationSendForm from './NotificationSendForm.jsx';
import NotificationTable from './NotificationTable.jsx';
import NotificationFormModal from './NotificationFormModal.jsx';
import NotificationDetailModal from './NotificationDetailModal.jsx';
import DeleteNotificationModal from './DeleteNotificationModal.jsx';
export default function NotificationManager() {
    const state = useNotificationManager();
    return (
        <div className="space-y-6 p-6">
            <NotificationHeader {...state} />
            <NotificationSendForm {...state} />
            <NotificationTable {...state} />
            {state.modalOpen && <NotificationFormModal {...state} />}
            {state.detail && <NotificationDetailModal {...state} />}
            {state.deleteId && <DeleteNotificationModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
