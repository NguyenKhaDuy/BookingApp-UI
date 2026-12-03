import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useOtpManager from './useOtpManager';
import OtpHeader from './OtpHeader';
import OtpTable from './OtpTable';
import OtpPagination from './OtpPagination';
import DeleteOtpModal from './DeleteOtpModal';

export default function OtpManager() {
    const state = useOtpManager();
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-md">
            <OtpHeader {...state} />
            {state.loading ? (
                <div className="py-4 text-center text-gray-500">Đang tải...</div>
            ) : (
                <OtpTable {...state} />
            )}
            <OtpPagination {...state} />
            {state.confirmDelete && <DeleteOtpModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
