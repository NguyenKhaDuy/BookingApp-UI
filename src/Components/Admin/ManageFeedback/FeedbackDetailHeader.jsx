import React from 'react';
import { BadgeInfo, X } from 'lucide-react';
export default function FeedbackDetailHeader({ loadingDetail, sending, setSelected, setReply }) {
    return (
        <div className="flex items-center justify-between border-b bg-gradient-to-r from-orange-600 to-orange-500 p-4 text-white">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
                <BadgeInfo className="h-5 w-5" />
                Chi tiết Feedback
            </h3>
            {!loadingDetail && (
                <button
                    disabled={sending}
                    onClick={() => {
                        setSelected(null);
                        setReply('');
                    }}
                    className="opacity-90 transition hover:opacity-100"
                >
                    <X className="h-5 w-5" />
                </button>
            )}
        </div>
    );
}
