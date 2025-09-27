export function loadMessages(key = "messages") {
try {
const raw = localStorage.getItem(key);
return raw ? JSON.parse(raw) : [];
} catch (e) {
console.error("loadMessages error", e);
return [];
}
}


export function saveMessages(messages, key = "messages") {
try {
localStorage.setItem(key, JSON.stringify(messages));
} catch (e) {
console.error("saveMessages error", e);
}
}