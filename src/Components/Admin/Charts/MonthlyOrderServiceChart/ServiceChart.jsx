import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend, LabelList } from 'recharts';
export default function ServiceChart({ dataService }) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={dataService} margin={{ left: 80 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />

                <XAxis type="number" stroke="#ddd" />

                <YAxis dataKey="serviceName" type="category" width={150} stroke="#ddd" />

                <Tooltip
                    contentStyle={{
                        background: '#1e1e1e',
                        border: '1px solid #F97316',
                    }}
                    labelStyle={{ color: '#fff' }}
                />

                <Legend />

                <Bar dataKey="totalRequest" name="Số yêu cầu" fill="#F97316" radius={[0, 10, 10, 0]}>
                    <LabelList dataKey="totalRequest" position="right" style={{ fill: '#fff' }} />
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}
