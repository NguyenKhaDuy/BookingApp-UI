import React from 'react';
import { X } from 'lucide-react';
import TechnicianDetail from './TechnicianDetail';
export default function TechnicianDetailModal({ setShowDetail, loadingDetail, detailError, detailData }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3"
            onClick={() => setShowDetail(false)}
        >
            <div
                className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto overflow-x-hidden rounded-2xl bg-white p-4 shadow-2xl sm:p-5"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 z-10 mb-4 flex items-center justify-between border-b bg-white pb-3">
                    <h2 className="text-lg font-bold text-gray-800">Chi tiết kỹ thuật viên</h2>
                    <button
                        onClick={() => setShowDetail(false)}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        aria-label="Đóng"
                    >
                        <X size={22} />
                    </button>
                </div>
                {loadingDetail ? (
                    <div className="py-20 text-center text-gray-500">Đang tải thông tin...</div>
                ) : detailError ? (
                    <div className="py-12 text-center text-red-600">{detailError}</div>
                ) : detailData ? (
                    <TechnicianDetail data={detailData} />
                ) : (
                    <div className="py-12 text-center text-gray-500">Không có dữ liệu</div>
                )}
            </div>
        </div>
    );
}
