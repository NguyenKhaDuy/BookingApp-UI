import React from "react";
import { useState, useEffect } from 'react';
import { BarChart3, RefreshCw, Loader2 } from 'lucide-react';
import { request, base, list, err, input, btn } from './voucherUtils';
export default function ServiceCustomerChart({ revision }) {
    const [month, setMonth] = useState(new Date().getMonth() + 1);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        const c = new AbortController();
        setLoading(true);
        setError('');
        setRows([]);
        request.get(`${base}/statistic/service/customer`, {
            params: { month }, signal: c.signal,
        }).then((r) => {
            const data = list(r).map((s) => ({
                ...s, customerNumber: Math.max(0, Number(s.customerNumber) || 0),
            })).sort((a, b) => b.customerNumber - a.customerNumber);
            if (!c.signal.aborted) setRows(data);
        }).catch((e) => {
            if (!c.signal.aborted) setError(err(e));
        }).finally(() => {
            if (!c.signal.aborted) setLoading(false);
        });
        return () => c.abort();
    }, [month, revision, retry]);

    const total = rows.reduce((sum, s) => sum + s.customerNumber, 0);
    const max = rows[0]?.customerNumber || 0;
    const format = (n) => n.toLocaleString('vi-VN');
    return (
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-orange-50 p-3 text-orange-600"><BarChart3 size={24} /></div>
                    <div>
                        <h2 className="font-bold text-slate-900">Thống kê khách hàng theo dịch vụ</h2>
                        <p className="text-xs text-slate-500">Theo dõi số khách hàng sử dụng từng dịch vụ</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <select aria-label="Khoảng tháng thống kê" className={`${input} w-auto`} value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => <option key={m} value={m}>{m} tháng</option>)}
                    </select>
                    <button type="button" className={btn} disabled={loading} onClick={() => setRetry((n) => n + 1)} aria-label="Làm mới thống kê"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /></button>
                </div>
            </div>
            {loading ? (
                <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500"><Loader2 className="animate-spin" size={20} /> Đang tải thống kê...</div>
            ) : error ? (
                <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"><span>{error}</span><button type="button" className={btn} onClick={() => setRetry((n) => n + 1)}>Thử lại</button></div>
            ) : !rows.length ? (
                <p className="py-12 text-center text-sm text-slate-500">Không có dữ liệu thống kê.</p>
            ) : (
                <>
                    <div className="mb-6 grid gap-3 sm:grid-cols-3">
                        {[
                            ['Tổng theo dịch vụ', format(total)],
                            ['Số dịch vụ', format(rows.length)],
                            ['Số khách cao nhất', format(max)],
                        ].map(([label, value]) => (
                            <div key={label} className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold text-orange-600">{value}</p></div>
                        ))}
                    </div>
                    <div className="max-h-96 space-y-4 overflow-y-auto pr-2">
                        {rows.map((s) => (
                            <div key={s.idService}>
                                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                                    <span className="break-words font-medium text-slate-700">{s.nameService || s.idService}</span>
                                    <span className="shrink-0 font-bold text-orange-600">{format(s.customerNumber)} khách</span>
                                </div>
                                <div className="h-6 overflow-hidden rounded-lg bg-slate-100" role="img" aria-label={`${s.nameService}: ${format(s.customerNumber)} khách`}>
                                    <div className="h-full rounded-lg bg-gradient-to-r from-orange-400 to-orange-600 transition-all duration-500" style={{ width: `${max ? s.customerNumber / max * 100 : 0}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-xs text-slate-500">Tổng theo dịch vụ có thể tính trùng khách hàng sử dụng nhiều dịch vụ.</p>
                </>
            )}
        </section>
    );
}
