import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';
export default function MonthlyChart({ dataMonth }) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dataMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />

                <XAxis dataKey="month" stroke="#ddd" />
                <YAxis stroke="#ddd" />

                <Tooltip
                    contentStyle={{
                        background: '#1e1e1e',
                        border: '1px solid #F97316',
                    }}
                    labelStyle={{ color: '#fff' }}
                />

                <Legend />

                <Line
                    dataKey="totalRequest"
                    name="Tổng đơn"
                    stroke="#F97316"
                    strokeWidth={3}
                    dot={{
                        fill: '#F97316',
                        strokeWidth: 2,
                        r: 5,
                    }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
