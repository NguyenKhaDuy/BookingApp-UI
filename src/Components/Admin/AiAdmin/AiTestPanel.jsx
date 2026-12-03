import React from 'react';
import { styles } from './aiStyles.js';
import { Search } from 'lucide-react';

export default function AiTestPanel({ testText, setTestText, busy, runTest, testResult }) {
    return (
        <div style={styles.panel}>
            <h3>Thử phân loại Intent</h3>
            <textarea
                style={styles.input}
                rows={4}
                value={testText}
                onChange={(e) => setTestText(e.target.value)}
                placeholder="Ví dụ: Máy lạnh báo lỗi E1"
            />
            <button style={styles.primary} disabled={busy || !testText.trim()} onClick={runTest}>
                <Search size={16} /> Phân loại
            </button>
            {testResult && <pre style={styles.result}>{JSON.stringify(testResult, null, 2)}</pre>}
        </div>
    );
}
