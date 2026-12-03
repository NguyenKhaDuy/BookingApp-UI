import React from 'react';

export default function InvoiceDetailTable({ detail }) {
    return (
        <div className="mt-3 overflow-hidden rounded-md border border-gray-200 bg-white">
            <table className="w-full text-sm">
                <thead className="border-b bg-gray-100 font-medium text-gray-700">
                    <tr>
                        <th className="px-3 py-2 text-left">Tên mặt hàng</th>
                        <th className="px-3 py-2 text-center">SL</th>
                        <th className="px-3 py-2 text-right">Đơn giá</th>
                        <th className="px-3 py-2 text-right">Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    {detail.invoices.detailInvoiceDTOS.map((d, i) => (
                        <tr key={i} className="border-b">
                            <td className="px-3 py-2">{d.name}</td>
                            <td className="px-3 py-2 text-center">{d.quantity}</td>
                            <td className="px-3 py-2 text-right">{d.price.toLocaleString()} VND</td>
                            <td className="px-3 py-2 text-right font-medium">{d.total_price.toLocaleString()} VND</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
