import React from "react";


export default function MessageList({ messages = [] }) {
if (!messages || messages.length === 0) {
return <div className="text-gray-400 text-center mt-8">Chưa có tin nhắn — gửi một tin nhé!</div>;
}


return (
<>
{messages.map((msg) => (
<div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
<div className={`px-3 py-2 rounded-xl max-w-xs ${msg.sender === "me" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"}`}>
<div>{msg.text}</div>
<div className="text-[10px] text-gray-400 mt-1 text-right">{new Date(msg.createdAt || Date.now()).toLocaleTimeString()}</div>
</div>
</div>
))}
</>
);
}