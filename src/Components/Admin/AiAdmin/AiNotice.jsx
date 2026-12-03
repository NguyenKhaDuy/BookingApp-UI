import React from 'react';
import { styles } from './aiStyles.js';
export default function AiNotice({ notice, setNotice }) {
    return notice ? (
        <div role="alert" style={styles.error}>
            {notice} <button onClick={() => setNotice('')}>×</button>
        </div>
    ) : null;
}
