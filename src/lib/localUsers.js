const KEY = "extraUsers";

export function getExtraUsers() {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function addExtraUser(user) {
    const list= getExtraUsers();
    localStorage.setItem(KEY, JSON.stringify([user, ...list]));
}

export function findExtraUserById(id) {
    return getExtraUsers().find((u) => String(u.id) === String(id));
}