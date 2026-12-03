import React from 'react';
const getStatusStyle = (status) => {
    switch (status) {
        case 'VALID':
            return 'text-green-600 bg-green-100';
        case 'USED':
            return 'text-blue-600 bg-blue-100';
        case 'EXPIRED':
            return 'text-red-600 bg-red-100';
        default:
            return 'text-gray-600 bg-gray-100';
    }
};
export default function OtpStatusBadge({ status }) {
    return <span className={`rounded-md px-2 py-1 text-xs ${getStatusStyle(status)}`}>{status}</span>;
}
