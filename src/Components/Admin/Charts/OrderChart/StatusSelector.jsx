import React from 'react';

export default function StatusSelector({ statusId, setStatusId, loadingStatus, statusList }) {
    return (
        <select
            value={statusId}
            onChange={(e) => setStatusId(e.target.value)}
            disabled={loadingStatus || statusList.length === 0}
            className="rounded border bg-[#0f1f36] px-3 py-2 text-white"
        >
            {loadingStatus ? (
                <option value="">Đang tải trạng thái...</option>
            ) : statusList.length === 0 ? (
                <option value="">Không có trạng thái</option>
            ) : (
                statusList.map((item) => (
                    <option key={item.id_status} value={item.id_status}>
                        {item.nameStatus}
                    </option>
                ))
            )}
        </select>
    );
}
