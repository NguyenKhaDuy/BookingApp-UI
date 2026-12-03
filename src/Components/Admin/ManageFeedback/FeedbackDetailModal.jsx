import React from 'react';
import FeedbackDetailHeader from './FeedbackDetailHeader';
import FeedbackDetailLoading from './FeedbackDetailLoading';
import CustomerInfo from './CustomerInfo';
import FeedbackContent from './FeedbackContent';
import FeedbackReply from './FeedbackReply';
export default function FeedbackDetailModal(props) {
    return (
        <div className="fixed inset-0 z-50 !mt-0 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
            <div className="w-full max-w-3xl animate-[fadeIn_0.2s_ease] overflow-hidden rounded-2xl bg-white shadow-2xl">
                <FeedbackDetailHeader {...props} />
                <div className="max-h-[75vh] space-y-6 overflow-y-auto p-5">
                    {props.loadingDetail ? (
                        <FeedbackDetailLoading />
                    ) : (
                        <>
                            <CustomerInfo {...props} />
                            <FeedbackContent {...props} />
                            <FeedbackReply {...props} />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
