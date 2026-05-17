const META = {
  positive: { icon: "😊", label: "Positive", cls: "bg-green-100 text-green-800" },
  negative: { icon: "😢", label: "Negative", cls: "bg-red-100 text-red-800" },
  neutral:  { icon: "😐", label: "Neutral",  cls: "bg-gray-100 text-gray-600" },
  crisis:   { icon: "🚨", label: "Crisis",   cls: "bg-orange-100 text-orange-800" },
};

export default function SentimentBadge({ sentiment }) {
  const m = META[sentiment] || META.neutral;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${m.cls}`}>
      {m.icon} {m.label}
    </span>
  );
}
