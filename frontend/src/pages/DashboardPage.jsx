/**
 * pages/DashboardPage.jsx - Analytics dashboard page.
 * Fetches data from /api/dashboard/ and renders charts.
 */

import { useDashboard } from "../hooks/useDashboard";
import SentimentBadge   from "../components/UI/SentimentBadge";

const COLORS = {
  positive: "#4CAF50", negative: "#F44336",
  neutral:  "#2196F3", crisis:   "#FF5722",
};

export default function DashboardPage() {
  const { data, isLoading, error, refetch } = useDashboard();

  if (isLoading) return (
    <div className="flex items-center justify-center h-screen text-gray-400 font-body">
      Loading analytics…
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-screen text-red-400 font-body">{error}</div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 px-6 h-14 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
          <span className="font-display text-base text-gray-900">MindEase</span>
        </div>
        <div className="flex gap-1 ml-4">
          <a href="/"          className="px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:bg-gray-50">Chat</a>
          <a href="/dashboard" className="px-3 py-1.5 rounded-lg text-sm bg-green-50 text-green-800 font-medium">Dashboard</a>
        </div>
        <button onClick={refetch} className="ml-auto text-xs text-gray-400 border border-gray-200 rounded-lg px-3 py-1.5 hover:border-green-600 hover:text-green-700 transition-all">
          ↺ Refresh
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-5 py-8">
        <h1 className="font-display text-2xl text-gray-900 mb-1">Dashboard</h1>
        <p className="text-sm text-gray-400 mb-7">Sentiment analytics from your conversations</p>

        {data?.total === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="text-3xl mb-3">💬</div>
            <h3 className="font-display text-lg text-gray-800 mb-2">No data yet</h3>
            <p className="text-sm text-gray-400">
              Have a conversation on the <a href="/" className="text-green-700 hover:underline">chat page</a> first.
            </p>
          </div>
        ) : (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
              {[
                { label: "Total",    value: data?.total,                             cls: "border-l-green-700" },
                { label: "😊 Positive", value: data?.sentiment_data?.positive,       cls: "border-l-green-500" },
                { label: "😢 Negative", value: data?.sentiment_data?.negative,       cls: "border-l-red-500"   },
                { label: "😐 Neutral",  value: data?.sentiment_data?.neutral,        cls: "border-l-blue-500"  },
                { label: "🚨 Crisis",   value: data?.sentiment_data?.crisis,         cls: "border-l-orange-500"},
              ].map(s => (
                <div key={s.label} className={`bg-white rounded-xl border border-gray-100 border-l-4 ${s.cls} p-4`}>
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">{s.label}</div>
                  <div className="font-display text-3xl text-gray-900">{s.value ?? 0}</div>
                </div>
              ))}
            </div>

            {/* Recent messages table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h3 className="font-display text-base text-gray-900">Recent Messages</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left px-5 py-3 text-xs uppercase tracking-wider text-gray-400 font-medium">Message</th>
                      <th className="text-left px-5 py-3 text-xs uppercase tracking-wider text-gray-400 font-medium">Sentiment</th>
                      <th className="text-left px-5 py-3 text-xs uppercase tracking-wider text-gray-400 font-medium">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.recent?.map((r, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3 text-gray-700 max-w-sm truncate">{r.message}</td>
                        <td className="px-5 py-3"><SentimentBadge sentiment={r.sentiment} /></td>
                        <td className="px-5 py-3 text-gray-400 text-xs">{r.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
