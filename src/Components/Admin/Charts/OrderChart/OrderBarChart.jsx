import React from 'react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend, LabelList } from 'recharts';

export default function OrderBarChart({ loading, loadingStatus, statusId, data }) {
    return (
        <div className="h-[360px] w-full rounded-3xl border border-white/10 bg-[#0f1f36] p-4">
            {loading || loadingStatus ? (
                <div className="text-center text-orange-400">Đang tải...</div>
            ) : !statusId || data.length === 0 ? (
                <div className="text-center text-gray-400">Chưa có dữ liệu</div>
            ) : (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2a3f63" />

                        <XAxis dataKey="label" stroke="#fff" />
                        <YAxis stroke="#fff" />

                        <Legend wrapperStyle={{ color: '#fff' }} />

                        <Tooltip
                            cursor={{
                                fill: 'rgba(255,255,255,0.05)',
                            }}
                            contentStyle={{
                                background: '#0f1f36',
                                border: '1px solid rgba(255,255,255,0.3)',
                                borderRadius: '10px',
                            }}
                            labelStyle={{ color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                        />

                        <Bar
                            dataKey="orders"
                            name="Số đơn hàng"
                            fill="#F97316"
                            stroke="#F97316"
                            strokeWidth={2}
                            radius={[10, 10, 0, 0]}
                        >
                            <LabelList
                                dataKey="orders"
                                position="top"
                                formatter={(value) => Number(value).toLocaleString('vi-VN')}
                                style={{
                                    fill: '#fff',
                                    fontWeight: 600,
                                    textShadow: '0px 0px 6px rgba(0,0,0,0.8)',
                                }}
                            />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
