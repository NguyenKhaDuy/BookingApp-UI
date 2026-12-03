import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useNotificationManager from './useNotificationManager';
import NotificationHeader from './NotificationHeader';
import NotificationSendForm from './NotificationSendForm';
import NotificationTable from './NotificationTable';
import NotificationFormModal from './NotificationFormModal';
import NotificationDetailModal from './NotificationDetailModal';
export default function NotificationManager() {
    const state = useNotificationManager();
    return (
        <div className="w-full min-w-0 max-w-full space-y-6 p-3 md:p-6">
            <NotificationHeader {...state} />
            <NotificationSendForm {...state} />
            <NotificationTable {...state} />
            {state.modalOpen && <NotificationFormModal {...state} />}
            {state.detail && <NotificationDetailModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
