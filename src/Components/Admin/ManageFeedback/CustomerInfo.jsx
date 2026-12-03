import React from 'react';

export default function CustomerInfo({ selected }) {
    return (
        <div className="space-y-1 rounded-xl border bg-gray-50 p-4">
            <p>
                <b>Khách hàng:</b> {selected.name_customer}
            </p>
            <p>
                <b>Email:</b> {selected.email_customer}
            </p>
            <p>
                <b>SĐT:</b> {selected.phone_number_customer}
            </p>
            <p>
                <b>Dịch vụ:</b> {selected.name_service}
            </p>
            <p>
                <b>KTV:</b> {selected.name_techinician || '—'}
            </p>
            <p>
                <b>Mô tả:</b> {selected.description}
            </p>
        </div>
    );
}
