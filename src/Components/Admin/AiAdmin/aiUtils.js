// Sửa API_BASE theo cấu hình web KingTech nếu frontend dùng proxy khác.
export const API_BASE = 'http://localhost:8082/api/admin/ai';
export const cookie = (name) =>
    document.cookie
        .split('; ')
        .find((x) => x.startsWith(name + '='))
        ?.slice(name.length + 1);
export const empty = {
    intents: { code: '', name: '', description: '', enabled: true },
    examples: { intentId: '', exampleText: '', verified: true },
    knowledge: { intentId: '', title: '', content: '', systemPrompt: '', enabled: true },
};

export const getCurrentUserId = () => {
    try {
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        return String(user?.id_user || user?.idUser || '').trim();
    } catch {
        return '';
    }
};
