import React from 'react';
import { styles } from './aiStyles.js';
import StaffInfo from './StaffInfo.jsx';

export default function AiFormModal({ form, setForm, editing, tab, intents, busy, save }) {
    const input = (key, label, multiline = false) => (
        <label style={styles.field} key={key}>
            <span>{label}</span>
            {multiline ? (
                <textarea
                    rows={key === 'systemPrompt' ? 7 : 4}
                    value={form[key] || ''}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    style={styles.input}
                />
            ) : (
                <input
                    value={form[key] ?? ''}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    style={styles.input}
                    disabled={!!editing && key === 'code'}
                />
            )}
        </label>
    );
    return (
        <div
            style={styles.overlay}
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) setForm(null);
            }}
        >
            <div style={styles.modal}>
                <h3>
                    {editing ? 'Chỉnh sửa' : 'Thêm mới'} {tab}
                </h3>
                {tab === 'intents' ? (
                    <>
                        {input('code', 'Mã Intent')}
                        {input('name', 'Tên Intent')}
                        {input('description', 'Mô tả', true)}
                    </>
                ) : (
                    <>
                        <label style={styles.field}>
                            Intent
                            <select
                                style={styles.input}
                                value={form.intentId}
                                onChange={(e) => setForm({ ...form, intentId: e.target.value })}
                            >
                                <option value="">Chọn Intent</option>
                                {intents.map((i) => (
                                    <option key={i.id} value={i.id}>
                                        {i.code} — {i.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                        {tab === 'examples' ? (
                            <>
                                {input('exampleText', 'Câu hỏi mẫu', true)}
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={!!form.verified}
                                        onChange={(e) => setForm({ ...form, verified: e.target.checked })}
                                    />{' '}
                                    Đã xác minh
                                </label>
                            </>
                        ) : (
                            <>
                                {input('title', 'Tiêu đề')}
                                {input('systemPrompt', 'System Prompt', true)}
                                {input('content', 'Nội dung kiến thức', true)}
                            </>
                        )}
                    </>
                )}
                {editing && <StaffInfo item={editing} />}
                {tab !== 'examples' && (
                    <label>
                        <input
                            type="checkbox"
                            checked={!!form.enabled}
                            onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
                        />{' '}
                        Kích hoạt
                    </label>
                )}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                    <button style={styles.secondary} onClick={() => setForm(null)}>
                        Hủy
                    </button>
                    <button style={styles.primary} disabled={busy} onClick={save}>
                        Lưu thay đổi
                    </button>
                </div>
            </div>
        </div>
    );
}
