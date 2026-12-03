import React from 'react';
import { Mail, Phone, Eye } from 'lucide-react';
import Avatar from './Avatar';
import StatusBadge from './StatusBadge';
import { getStatus } from './customerUtils ';
export default function CustomerRow({ c, setDetail, setDetailError, setLoadingDetail, setSelected }) {
    return (
        <tr key={c.id_user} className="hover:bg-orange-50/30">
            <td className="px-3 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar customer={c} />
                    <div className="min-w-0">
                        <p className="break-words font-semibold text-slate-800">{c.full_name || '---'}</p>
                        <p title={c.id_user} className="mt-1 truncate text-xs text-slate-400">
                            {c.id_user}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-3 py-3">
                <div className="flex items-start gap-1.5 text-slate-600">
                    <Mail size={14} className="mt-0.5 shrink-0 text-slate-400" />
                    <span className="min-w-0 break-all">{c.email || '---'}</span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Phone size={13} className="shrink-0 text-slate-400" />
                    <span className="break-all">{c.phone_number || '---'}</span>
                </div>
            </td>
            <td className="px-3 py-3">
                <StatusBadge status={getStatus(c)} />
            </td>
            <td className="px-3 py-3">
                <div className="flex flex-wrap items-center gap-1.5">
                    <button
                        title="Xem chi tiết"
                        aria-label="Xem chi tiết"
                        onClick={() => {
                            setDetail(c);
                            setDetailError('');
                            setLoadingDetail(true);
                            setSelected(c);
                        }}
                        className="rounded-lg bg-orange-50 p-2 text-orange-600 hover:bg-orange-100"
                    >
                        <Eye size={17} />
                    </button>
                </div>
            </td>
        </tr>
    );
}
