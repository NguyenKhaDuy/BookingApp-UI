import React from 'react';
import { styles } from './aiStyles.js';

export default function AiTabs({ tab, setTab, setForm, setFilter }) {
    return (
        <div style={styles.tabs}>
            {[
                ['intents', 'Intent'],
                ['examples', 'Example'],
                ['knowledge', 'Knowledge'],
                ['test', 'Kiểm thử'],
            ].map(([id, label]) => (
                <button
                    key={id}
                    style={{ ...styles.tab, ...(tab === id ? styles.active : {}) }}
                    onClick={() => {
                        setTab(id);
                        setForm(null);
                        setFilter('');
                    }}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
