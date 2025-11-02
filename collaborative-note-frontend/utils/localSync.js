
export function loadFromLocal() { try { const raw = localStorage.getItem('collab_notes'); return raw ? JSON.parse(raw) : []; } catch (e) { return []; } }
export function saveToLocal(notes) { try { localStorage.setItem('collab_notes', JSON.stringify(notes)); } catch (e) { } }
