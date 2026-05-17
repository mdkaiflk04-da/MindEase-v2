export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  const time = new Date(message.id).toLocaleTimeString([], {
    hour: "2-digit", minute: "2-digit"
  });

  return (
    <div className={`flex gap-2 ${isUser ? "flex-row-reverse" : ""}`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0 mt-0.5
        ${isUser ? "bg-green-900 text-white text-xs font-medium" : "bg-green-100"}`}>
        {isUser ? "You" : "🌿"}
      </div>
      <div className={`max-w-lg px-4 py-3 rounded-2xl text-sm leading-relaxed
        ${isUser
          ? "bg-green-900 text-white rounded-br-sm"
          : "bg-white text-gray-800 rounded-bl-sm shadow-sm border border-gray-100"
        }`}>
        <p>{message.text}</p>
        <div className={`text-xs mt-1 opacity-50 ${isUser ? "text-right" : ""}`}>{time}</div>
      </div>
    </div>
  );
}
