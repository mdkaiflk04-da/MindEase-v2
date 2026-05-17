/**
 * pages/ChatPage.jsx - Main chat page.
 * Composes Sidebar + ChatWindow.
 * Replace components here to swap UI without touching logic.
 */

import { useState } from "react";
import Sidebar    from "../components/Sidebar/Sidebar";
import ChatWindow from "../components/Chat/ChatWindow";
import { useChat } from "../hooks/useChat";

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { sendMessage } = useChat();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/20 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar — hidden on mobile, slide in when open */}
      <div className={`
        fixed md:relative z-30 h-full transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <Sidebar
          onMoodSelect={sendMessage}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Mobile menu button */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden absolute top-3.5 left-4 z-10 flex flex-col gap-1 p-1"
        >
          {[0,1,2].map(i => <span key={i} className="block w-5 h-0.5 bg-gray-600 rounded" />)}
        </button>

        <ChatWindow />
      </div>
    </div>
  );
}
