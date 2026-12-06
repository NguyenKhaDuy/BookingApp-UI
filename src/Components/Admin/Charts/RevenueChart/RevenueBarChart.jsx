import React from 'react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend, LabelList } from 'recharts';
import { Loader2, AlertCircle, ChartNoAxesColumn } from 'lucide-react';
const format = (v) => Number(v).toLocaleString('vi-VN');
export default function RevenueBarChart({ loading, data, error, refresh }) {
    return (
        <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
            <h3 className="font-bold text-slate-800">So sánh doanh thu và chi phí voucher</h3>
            <p className="mt-1 text-xs text-slate-500">Đơn vị: VNĐ · Theo khoảng thời gian đã chọn</p>
            <div className="mt-4 h-[360px] w-full min-w-0">
                {loading ? (
                    <div
                        role="status"
                        className="flex h-full flex-col items-center justify-center gap-3 text-sm text-slate-500"
                    >
                        <Loader2 className="animate-spin text-orange-500" size={28} />
                        Đang tải dữ liệu...
                    </div>
                ) : error ? (
                    <div
                        role="alert"
                        className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm text-red-600"
                    >
                        <AlertCircle size={28} />
                        {error}
                        <button
                            type="button"
                            onClick={refresh}
                            className="rounded-lg border border-slate-200 px-4 py-2 text-slate-700 hover:bg-slate-50"
                        >
                            Thử lại
                        </button>
                    </div>
                ) : !data.length ? (
                    <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-slate-400">
                        <ChartNoAxesColumn size={32} />
                        Chưa có dữ liệu
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} margin={{ top: 32, right: 12, left: 0, bottom: 8 }} barGap={16}>
                            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4" />
                            <XAxis
                                dataKey="label"
                                tick={{ fill: '#64748b', fontSize: 11 }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                width={80}
                                tick={{ fill: '#64748b', fontSize: 11 }}
                                tickFormatter={format}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip
                                formatter={(v) => `${format(v)} ₫`}
                                cursor={{ fill: '#f8fafc' }}
                                contentStyle={{
                                    background: '#fff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: 12,
                                    boxShadow: '0 4px 16px #0f172a10',
                                }}
                            />
                            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                            {[
                                ['totalRevenue', 'Doanh thu thu vào', '#F97316'],
                                ['totalVoucherCost', 'Chi phí voucher', '#38BDF8'],
                            ].map(([key, name, fill]) => (
                                <Bar
                                    key={key}
                                    dataKey={key}
                                    name={name}
                                    fill={fill}
                                    radius={[8, 8, 0, 0]}
                                    maxBarSize={90}
                                >
                                    <LabelList
                                        dataKey={key}
                                        position="top"
                                        formatter={format}
                                        style={{ fill: '#334155', fontSize: 11, fontWeight: 600 }}
                                    />
                                </Bar>
                            ))}
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </div>
        </section>
    );
}
