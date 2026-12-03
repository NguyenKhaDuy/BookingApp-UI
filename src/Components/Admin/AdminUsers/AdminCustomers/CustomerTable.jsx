import { Users, Loader2 } from 'lucide-react';
import CustomerRow from './CustomerRow.jsx';

export default function CustomerTable({ loading, filtered, openDetail, openStatus }) {
    return (
        <div className="w-full min-w-0 overflow-x-auto">
            <table className="w-full min-w-[620px] table-fixed text-left text-sm">
                <colgroup>
                    <col style={{ width: '30%' }} />
                    <col style={{ width: '30%' }} />
                    <col style={{ width: '23%' }} />
                    <col style={{ width: '17%' }} />
                </colgroup>
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                    <tr>
                        {['Khách hàng', 'Liên hệ', 'Trạng thái tài khoản', 'Thao tác'].map((label) => (
                            <th key={label} className="px-3 py-3">
                                {label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {loading ? (
                        <tr>
                            <td colSpan={4} className="py-14 text-center text-slate-500">
                                <Loader2 className="mx-auto mb-2 animate-spin text-orange-500" />
                                Đang tải khách hàng...
                            </td>
                        </tr>
                    ) : !filtered.length ? (
                        <tr>
                            <td colSpan={4} className="py-14 text-center text-slate-500">
                                <Users className="mx-auto mb-2 text-slate-300" size={32} />
                                Không tìm thấy khách hàng
                            </td>
                        </tr>
                    ) : (
                        filtered.map((c) => (
                            <CustomerRow key={c.id_user} c={c} openDetail={openDetail} openStatus={openStatus} />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
