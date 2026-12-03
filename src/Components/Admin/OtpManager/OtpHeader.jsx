import React from 'react';
import { KeyRound } from 'lucide-react';

export default function OtpHeader({ selectedKeys, canDelete, clearSelection, setConfirmDelete, loading }) {
    return (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-gray-800">
                <KeyRound className="h-6 w-6 text-orange-600" /> Quản lý OTP
            </h2>
            <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-orange-600">Đã chọn: {selectedKeys.length} OTP</span>
                {selectedKeys.length > 0 && (
                    <>
                        <button
                            type="button"
                            onClick={clearSelection}
                            disabled={loading}
                            className="rounded-lg border px-3 py-2 text-sm"
                        >
                            Bỏ chọn
                        </button>
                        <button
                            type="button"
                            disabled={!canDelete || loading}
                            onClick={() => setConfirmDelete(true)}
                            className="rounded-lg bg-red-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Xóa {selectedKeys.length} mục
                        </button>
                        {!canDelete && (
                            <span className="text-xs text-red-600">Có OTP thiếu ID hoặc trùng ID, không thể xóa.</span>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
