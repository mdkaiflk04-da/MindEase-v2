/**
 * Chat/ChatWindow.jsx - Main chat interface component.
 * Composes MessageBubble, TypingIndicator, InputBar.
 * Replace this component to swap the entire chat UI.
 */

import { useEffect, useRef } from "react";
import MessageBubble   from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import InputBar        from "./InputBar";
import SentimentBadge  from "../UI/SentimentBadge";
import { useChat }     from "../../hooks/useChat";

export default function ChatWindow() {
  const { messages, isLoading, sentiment, overall, error, sendMessage, clearChat } = useChat();
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full bg-gray-50">

      {/* Header */}
      <header className="flex items-center gap-3 px-5 h-14 bg-white border-b border-gray-100 flex-shrink-0">
        <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center text-lg">🌿</div>
        <div className="flex-1">
          <h2 className="font-display text-sm font-medium text-gray-900">Your Safe Space</h2>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
            Always here for you
          </p>
        </div>
        <button
          onClick={clearChat}
          className="text-xs text-gray-400 border border-gray-200 rounded-lg px-3 py-1.5 hover:border-green-600 hover:text-green-700 transition-all"
        >
          ↺ Reset
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4 scroll-smooth">
        {/* Welcome state */}
        {messages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🌿</div>
            <h3 className="font-display text-xl text-green-900 mb-2">Hello, I'm MindEase</h3>
            <p className="text-sm text-gray-400 max-w-xs mx-auto leading-relaxed">
              A safe space to share what's on your mind. I'm here to listen.
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isLoading && <TypingIndicator />}
        {error && <p className="text-xs text-red-400 text-center">{error}</p>}
        <div ref={bottomRef} />
      </div>

      {/* Sentiment strip */}
      {(sentiment || overall) && (
        <div className="px-5 py-2 bg-white border-t border-gray-100 flex items-center gap-3 text-xs text-gray-400 flex-shrink-0">
          {sentiment && (
            <span className="flex items-center gap-1.5">
              This message: <SentimentBadge sentiment={sentiment} />
            </span>
          )}
          {overall && (
            <>
              <span className="text-gray-200">·</span>
              <span className="flex items-center gap-1.5">
                Overall mood: <SentimentBadge sentiment={overall} />
              </span>
            </>
          )}
        </div>
      )}

      {/* Input */}
      <InputBar onSend={sendMessage} disabled={isLoading} />
    </div>
  );
}
