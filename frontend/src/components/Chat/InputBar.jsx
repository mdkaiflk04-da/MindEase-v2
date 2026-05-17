import { useState, useRef, useEffect } from "react";

const EMOJIS = ["😊", "😢", "😡", "❤️"];

export default function InputBar({ onSend, disabled }) {
  const [text, setText] = useState("");
  const ref = useRef(null);

  useEffect(() => { ref.current?.focus(); }, []);

  const handleSend = () => {
    if (!text.trim() || disabled) return;
    onSend(text);
    setText("");
    if (ref.current) ref.current.style.height = "auto";
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div className="p-3 pb-4 bg-white border-t border-gray-100">
      {/* Emoji buttons */}
      <div className="flex items-center gap-1.5 mb-2.5">
        {EMOJIS.map((e) => (
          <button
            key={e}
            onClick={() => setText((p) => p + e)}
            className="text-xl w-8 h-7 rounded-lg bg-gray-50 border border-gray-200 hover:scale-110 transition-all"
          >
            {e}
          </button>
        ))}
        <span className="text-xs text-gray-400 ml-1">tap to express</span>
      </div>

      {/* Input + send */}
      <div className="flex gap-2 items-end">
        <textarea
          ref={ref}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
          }}
          onKeyDown={handleKey}
          disabled={disabled}
          rows={1}
          maxLength={1000}
          placeholder="Share what's on your mind…"
          className="flex-1 resize-none rounded-xl border border-gray-200 bg-gray-50
            px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none
            focus:border-green-700 transition-colors max-h-28 overflow-y-auto"
        />
        <button
          onClick={handleSend}
          disabled={disabled || !text.trim()}
          className="w-10 h-10 rounded-xl bg-green-900 text-white flex items-center
            justify-center hover:bg-green-700 transition-all disabled:opacity-40
            disabled:cursor-not-allowed flex-shrink-0 shadow-md"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path d="M3.105 3.105a.75.75 0 0 1 .958-.097l13.5 8.25a.75.75 0 0 1 0 1.284l-13.5 8.25a.75.75 0 0 1-1.105-.66V3.868a.75.75 0 0 1 .147-.763z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
