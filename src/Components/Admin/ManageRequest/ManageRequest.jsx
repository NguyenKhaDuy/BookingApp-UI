import React from 'react';
import RequestHeader from './RequestHeader.jsx';
import RequestFilters from './RequestFilters.jsx';
import RequestTable from './RequestTable.jsx';
import RequestPagination from './RequestPagination.jsx';
import RequestDetailModal from './RequestDetailModal.jsx';
import ImagePreview from './ImagePreview.jsx';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useManageRequest from './useManageRequest.js';
export default function ManageRequest() {
    const state = useManageRequest();
    return (
        <div className="p-6">
            <RequestHeader />
            <RequestFilters {...state} />
            <RequestTable {...state} />
            <RequestPagination {...state} />
            {state.open && state.detail && <RequestDetailModal {...state} />}
            {state.preview && <ImagePreview {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
