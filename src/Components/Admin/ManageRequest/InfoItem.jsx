import React from 'react';
const InfoItem = ({ label, value }) => (
    <div className="flex flex-col">
        <span className="text-xs text-gray-500">{label}</span>
        <span className="font-medium text-gray-800">{value}</span>
    </div>
);
export default InfoItem;
