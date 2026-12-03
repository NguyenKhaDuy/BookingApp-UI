import React from 'react';
import { styles } from './aiStyles.js';
import { Plus } from 'lucide-react';

export default function AiToolbar({ filter, setFilter, openForm, tab }) {
    return (
        <div style={styles.toolbar}>
            <input
                style={styles.input}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Tìm kiếm..."
            />
            <button style={styles.primary} onClick={() => openForm()}>
                <Plus size={16} /> Thêm {tab}
            </button>
        </div>
    );
}
