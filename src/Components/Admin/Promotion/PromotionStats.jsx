import React from 'react';
import StatCard from './StatCard';

export default function PromotionStats({ stats }) {
    return (
        <div
            className="mb-4 grid gap-3"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 155px), 1fr))' }}
        >
            {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
            ))}
        </div>
    );
}
