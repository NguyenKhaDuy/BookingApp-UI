import { useCallback, useEffect, useState } from 'react';
import { API_BASE, cookie, empty, getCurrentUserId } from './aiUtils.js';
export default function useAiAdmin() {
    const [tab, setTab] = useState('intents');
    const [intents, setIntents] = useState([]);
    const [examples, setExamples] = useState([]);
    const [knowledge, setKnowledge] = useState([]);
    const [stats, setStats] = useState({});
    const [filter, setFilter] = useState('');
    const [form, setForm] = useState(null);
    const [editing, setEditing] = useState(null);
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState('');
    const [testText, setTestText] = useState('');
    const [testResult, setTestResult] = useState(null);

    const api = useCallback(async (path, method = 'GET', body) => {
        const token = cookie('token');
        const res = await fetch(`${API_BASE}${path}`, {
            method,
            headers: {
                ...(token ? { Authorization: `Bearer ${decodeURIComponent(token)}` } : {}),
                ...(body ? { 'Content-Type': 'application/json' } : {}),
            },
            ...(body ? { body: JSON.stringify(body) } : {}),
            credentials: 'include',
        });
        if (!res.ok) {
            const raw = await res.text();
            let detail = raw;
            try {
                const json = JSON.parse(raw);
                detail = json.message || json.detail || raw;
            } catch {}
            throw new Error(`${res.status}: ${detail}`);
        }
        if (res.status === 204) return null;
        return res.json();
    }, []);

    const reload = useCallback(async () => {
        try {
            const [i, e, k, s] = await Promise.all([
                api('/intents'),
                api('/examples'),
                api('/knowledge'),
                api('/stats'),
            ]);
            setIntents(i);
            setExamples(e);
            setKnowledge(k);
            setStats(s);
            setNotice('');
        } catch (err) {
            setNotice(err.message);
        }
    }, [api]);
    useEffect(() => {
        reload();
    }, [reload]);

    const openForm = (item = null) => {
        setEditing(item);
        setForm(item ? { ...item } : { ...empty[tab], intentId: intents[0]?.id || '' });
    };
    const save = async () => {
        if (!form || busy) return;
        const idUser = getCurrentUserId();
        if (!idUser) {
            setNotice('Không tìm thấy ID người dùng đang đăng nhập. Vui lòng đăng nhập lại.');
            return;
        }
        if (['examples', 'knowledge'].includes(tab) && !String(form.intentId ?? '').trim()) {
            setNotice('Vui lòng chọn Intent.');
            return;
        }
        setBusy(true);
        try {
            let payload;
            if (tab === 'intents') {
                payload = {
                    code: form.code,
                    name: form.name,
                    description: form.description,
                    enabled: !!form.enabled,
                };
            } else if (tab === 'examples') {
                payload = {
                    intentId: String(form.intentId),
                    exampleText: form.exampleText,
                    verified: !!form.verified,
                };
            } else {
                payload = {
                    intentId: String(form.intentId),
                    title: form.title,
                    content: form.content,
                    systemPrompt: form.systemPrompt,
                    enabled: !!form.enabled,
                };
            }
            await api(`/${tab}${editing ? `/${editing.id}` : ''}`, editing ? 'PUT' : 'POST', { ...payload, idUser });
            setForm(null);
            setEditing(null);
            await reload();
        } catch (err) {
            setNotice(err.message);
        } finally {
            setBusy(false);
        }
    };
    const changeStatus = async (section, item) => {
        setBusy(true);
        try {
            await api(`/${section}/${item.id}/status?enabled=${!item.enabled}`, 'PATCH');
            await reload();
        } catch (err) {
            setNotice(err.message);
        } finally {
            setBusy(false);
        }
    };
    const approve = async (item) => {
        if (busy || item.verified || !item.id) return;
        const idUser = getCurrentUserId();
        if (!idUser) {
            setNotice('Không tìm thấy ID người dùng. Vui lòng đăng nhập lại.');
            return;
        }
        setBusy(true);
        try {
            await api(
                `/examples/${encodeURIComponent(item.id)}/approve/staffid=${encodeURIComponent(idUser)}`,
                'PATCH',
            );
            await reload();
        } catch (err) {
            setNotice(err.message);
        } finally {
            setBusy(false);
        }
    };

    const remove = async (section, item) => {
        if (!window.confirm(`Xóa ${section} #${item.id}?`)) return;
        setBusy(true);
        try {
            await api(`/${section}/${item.id}`, 'DELETE');
            await reload();
        } catch (err) {
            setNotice(err.message);
        } finally {
            setBusy(false);
        }
    };
    const runTest = async () => {
        setBusy(true);
        try {
            setTestResult(await api('/test', 'POST', { message: testText, context: '{}' }));
        } catch (err) {
            setNotice(err.message);
        } finally {
            setBusy(false);
        }
    };
    const current = tab === 'intents' ? intents : tab === 'examples' ? examples : knowledge;
    const filtered = current.filter((x) => JSON.stringify(x).toLowerCase().includes(filter.toLowerCase()));
    return {
        tab,
        setTab,
        intents,
        stats,
        filter,
        setFilter,
        form,
        setForm,
        editing,
        busy,
        notice,
        setNotice,
        testText,
        setTestText,
        testResult,
        reload,
        openForm,
        save,
        changeStatus,
        approve,
        remove,
        runTest,
        filtered,
    };
}
