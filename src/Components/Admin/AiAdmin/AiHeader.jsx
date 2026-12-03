import React from 'react';
import { styles } from './aiStyles.js';
import { BrainCircuit, RefreshCw } from 'lucide-react';

export default function AiHeader({ reload }) {
    return (
        <div style={styles.header}>
            <div>
                <h2 style={{ margin: 0, display: 'flex', gap: 10, alignItems: 'center' }}>
                    <BrainCircuit color="#f97316" /> Quản lý AI KingTech
                </h2>
                <p style={styles.muted}>Intent, câu hỏi mẫu và kiến thức AI</p>
            </div>
            <button style={styles.secondary} onClick={reload}>
                <RefreshCw size={16} /> Làm mới
            </button>
        </div>
    );
}
