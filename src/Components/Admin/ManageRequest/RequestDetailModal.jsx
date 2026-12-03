import React from 'react';
import RequestDetailHeader from './RequestDetailHeader.jsx';
import RequestInformation from './RequestInformation.jsx';
import RequestDescription from './RequestDescription.jsx';
import RequestImages from './RequestImages.jsx';
import RequestInvoice from './RequestInvoice.jsx';
import RequestFeedback from './RequestFeedback.jsx';
export default function RequestDetailModal({ detail, setOpen, setPreview }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
            <div className="flex w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
                <RequestDetailHeader detail={detail} setOpen={setOpen} />
                <div className="max-h-[75vh] space-y-5 overflow-y-auto px-6 py-5 text-sm text-gray-700">
                    <RequestInformation detail={detail} />
                    <RequestDescription detail={detail} />
                    <RequestImages detail={detail} setPreview={setPreview} />
                    {detail.invoices && <RequestInvoice detail={detail} />}
                    {detail.feedback?.length > 0 && <RequestFeedback detail={detail} />}
                </div>

                {/* FOOTER */}
                <div className="flex justify-end border-t bg-white px-6 py-4">
                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-md bg-gray-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-black"
                    >
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
}
