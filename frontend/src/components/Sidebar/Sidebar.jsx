/**
 * Sidebar/Sidebar.jsx - Left sidebar with quotes, mood buttons, crisis info.
 * Replace this component to swap the sidebar UI.
 */

import { useState, useEffect } from "react";
import { useChat } from "../../hooks/useChat";

const QUOTES = [
  "You don't have to control your thoughts. Just stop letting them control you.",
  "Even the darkest night will end and the sun will rise.",
  "You are allowed to be both a masterpiece and a work in progress.",
  "Healing is not linear. Every small step matters.",
  "You are worthy of the love you keep giving to others.",
  "The bravest thing you can do is keep going when everything feels hard.",
  "Rest is not weakness. It is part of the work.",
  "Your feelings are valid. All of them.",
];

const MOODS = [
  { label: "Happy",   msg: "I'm feeling happy today 😊" },
  { label: "Sad",     msg: "I'm feeling sad right now 😢" },
  { label: "Anxious", msg: "I'm feeling anxious 😰" },
  { label: "Angry",   msg: "I'm feeling angry 😡" },
  { label: "Tired",   msg: "I'm exhausted and drained 😴" },
  { label: "Lonely",  msg: "I'm feeling lonely 💙" },
];

export default function Sidebar({ onMoodSelect, onClose }) {
  const [qIdx, setQIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setQIdx((i) => (i + 1) % QUOTES.length);
        setFade(true);
      }, 400);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col gap-5 p-5 overflow-y-auto">

      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
        <span className="font-display text-lg text-gray-900">MindEase</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-0.5">
        <a href="/" className="px-3 py-2 rounded-lg text-sm bg-green-50 text-green-800 font-medium">Chat</a>
        <a href="/dashboard" className="px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 transition-colors">Dashboard</a>
      </nav>

      {/* Quote */}
      <div className="p-4 rounded-xl bg-green-900 text-white">
        <p className={`font-display italic text-sm leading-relaxed transition-opacity duration-400 ${fade ? "opacity-100" : "opacity-0"}`}>
          "{QUOTES[qIdx]}"
        </p>
      </div>

      {/* Mood */}
      <div>
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-2.5 font-medium">How are you feeling?</p>
        <div className="flex flex-wrap gap-1.5">
          {MOODS.map((m) => (
            <button
              key={m.label}
              onClick={() => { onMoodSelect?.(m.msg); onClose?.(); }}
              className="px-3 py-1.5 rounded-full border border-gray-200 text-xs text-gray-600
                hover:border-green-600 hover:text-green-800 hover:bg-green-50 transition-all"
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Crisis */}
      <div className="mt-auto p-3.5 rounded-xl border border-red-100 bg-red-50">
        <p className="text-xs uppercase tracking-widest text-red-600 font-medium mb-2">Need immediate help?</p>
        <p className="text-xs text-gray-600 mb-1">iCall <span className="text-red-600 font-medium">9152987821</span></p>
        <p className="text-xs text-gray-600">Vandrevala <span className="text-red-600 font-medium">1860-2662-345</span></p>
      </div>
    </aside>
  );
}
