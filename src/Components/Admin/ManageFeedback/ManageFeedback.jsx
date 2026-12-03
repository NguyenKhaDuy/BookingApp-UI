import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useManageFeedback from './useManageFeedback';
import FeedbackHeader from './FeedbackHeader';
import FeedbackTable from './FeedbackTable';
import FeedbackPagination from './FeedbackPagination';
import FeedbackDetailModal from './FeedbackDetailModal';
export default function ManageFeedback() {
    const state = useManageFeedback();
    return (
        <div className="w-full min-w-0 space-y-5 p-3 md:p-5">
            <FeedbackHeader />
            <FeedbackTable {...state} />
            <FeedbackPagination {...state} />
            {(state.selected || state.loadingDetail) && <FeedbackDetailModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
