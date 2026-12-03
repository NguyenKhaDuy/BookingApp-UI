import React from "react";
import { Loader2, AlertCircle, Gift } from 'lucide-react';
import { btn } from './voucherUtils';
import VoucherRow from './VoucherRow';
export default function VoucherTable({ loading, error, filtered, refresh, open }) {
 return (
<>
{loading || error || !filtered.length ? (
    <div className="flex flex-col items-center gap-3 p-14 text-sm text-slate-500">
        {loading ? <Loader2 className="animate-spin" /> : error ? <AlertCircle /> : <Gift />}
        {loading ? 'Đang tải voucher...' : error || 'Không có voucher phù hợp'}
        {error && (
            <button className={btn} onClick={() => refresh((n) => n + 1)}>
                Thử lại
            </button>
        )}
    </div>
) : (
    <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                    {[
                        'Mã voucher / Khuyến mãi',
                        'Ưu đãi',
                        'Lượt sử dụng',
                        'Thời gian',
                        'Trạng thái',
                        'Thao tác',
                    ].map((t) => (
                        <th key={t} className="px-4 py-3 font-semibold">
                            {t}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {filtered.map((v) => (
                    <VoucherRow key={v.idVoucher} v={v} open={open} />

                ))}
            </tbody>
        </table>
    </div>
)}
</>
 );
}
