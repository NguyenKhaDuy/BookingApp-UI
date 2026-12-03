import React from 'react';
import { Receipt } from 'lucide-react';
import InfoItem from './InfoItem.jsx';
import InvoiceDetailTable from './InvoiceDetailTable.jsx';
export default function RequestInvoice({ detail }) {
    return (
        <div className="rounded-lg border border-gray-200 bg-gray-50/70 p-4">
            {/* HEADER */}
            <div className="mb-2 flex items-center gap-2">
                <Receipt size={16} className="text-gray-700" />
                <p className="font-semibold text-gray-800">Hóa đơn</p>
            </div>

            {/* INFO */}
            <div className="mb-2 grid grid-cols-2 gap-y-1 text-sm">
                <InfoItem label="Mã hóa đơn" value={detail.invoices.id_invoices} />
                <InfoItem label="Phương thức thanh toán" value={detail.invoices.payment_method ?? '—'} />

                <InfoItem
                    label="Trạng thái thanh toán"
                    value={
                        detail.invoices.name_status === 'PAID' ? (
                            <span className="font-medium text-green-600">Đã thanh toán</span>
                        ) : (
                            <span className="font-medium text-red-600">Chưa thanh toán</span>
                        )
                    }
                />

                <InfoItem
                    label="Tổng tiền"
                    value={
                        <span className="font-semibold text-green-600">
                            {detail.invoices.total_amount.toLocaleString()} VND
                        </span>
                    }
                />

                <InfoItem label="Ngày thanh toán" value={detail.invoices.paid_at} />
            </div>

            {/* CHI TIẾT HÓA ĐƠN */}
            {detail.invoices.detailInvoiceDTOS?.length > 0 && <InvoiceDetailTable detail={detail} />}
        </div>
    );
}
