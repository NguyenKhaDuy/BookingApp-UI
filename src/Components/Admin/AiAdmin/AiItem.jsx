import React from 'react';
import { styles } from './aiStyles.js';
import { CheckCircle2, Pencil, Trash2 } from 'lucide-react';
import StaffInfo from './StaffInfo.jsx';

export default function AiItem({ item, tab, busy, approve, changeStatus, openForm, remove }) {
    return (
        <div key={item.id} style={styles.item}>
            <div style={{ flex: 1, minWidth: 0 }}>
                <strong>{tab === 'intents' ? item.name : tab === 'examples' ? item.exampleText : item.title}</strong>
                <div style={styles.muted}>
                    {tab === 'intents' ? item.code : item.intentCode} · #{item.id}
                </div>
                {tab === 'intents' && <div style={styles.muted}>{item.description}</div>}
                <StaffInfo item={item} />
            </div>
            {tab === 'examples' ? (
                <button style={styles.secondary} disabled={busy || item.verified} onClick={() => approve(item)}>
                    <CheckCircle2 size={16} /> {item.verified ? 'Đã duyệt' : 'Duyệt'}
                </button>
            ) : (
                <button style={styles.secondary} disabled={busy} onClick={() => changeStatus(tab, item)}>
                    {item.enabled ? 'Đang bật' : 'Đã tắt'}
                </button>
            )}
            <button style={styles.iconButton} title="Sửa" onClick={() => openForm(item)}>
                <Pencil size={17} />
            </button>
            {tab !== 'intents' && (
                <button style={styles.iconButton} title="Xóa" disabled={busy} onClick={() => remove(tab, item)}>
                    <Trash2 size={17} />
                </button>
            )}
        </div>
    );
}
