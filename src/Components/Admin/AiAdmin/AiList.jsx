import React from 'react';
import { styles } from './aiStyles.js';
import AiItem from './AiItem.jsx';
export default function AiList({ filtered, ...props }) {
    return (
        <div style={styles.panel}>
            {filtered.map((item) => (
                <AiItem key={item.id} item={item} {...props} />
            ))}
            {filtered.length === 0 && <p style={styles.muted}>Chưa có dữ liệu phù hợp.</p>}
        </div>
    );
}
