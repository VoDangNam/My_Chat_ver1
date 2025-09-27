import React, { useState } from "react";


export default function MessageInput({ onSend }) {
const [text, setText] = useState("");


const handleSend = () => {
if (!text.trim()) return;
onSend(text);
setText("");
};


return (
<div className="flex gap-2">
<textarea
className="flex-1 border rounded-xl px-3 py-2 focus:outline-none resize-none h-10"
value={text}
onChange={(e) => setText(e.target.value)}
onKeyDown={(e) => {
if (e.key === "Enter" && !e.shiftKey) {
e.preventDefault();
handleSend();
}
}}
placeholder="Nhập tin nhắn..."
aria-label="Nhập tin nhắn"
/>


<button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600">
Gửi
</button>
</div>
);
}