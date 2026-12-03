import React from 'react';
import { styles } from './aiStyles.js';

export default function AiStats({ stats }) {
    return (
        <div style={styles.cards}>
            {[
                ['Tổng Intent', stats.totalIntents],
                ['Đang bật', stats.activeIntents],
                ['Câu mẫu chờ duyệt', stats.pendingExamples],
                ['Knowledge', stats.totalKnowledge],
            ].map(([label, value]) => (
                <div key={label} style={styles.card}>
                    <span style={styles.muted}>{label}</span>
                    <strong style={{ fontSize: 26 }}>{value ?? '—'}</strong>
                </div>
            ))}
        </div>
    );
}
