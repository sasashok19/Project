const SENTIMENT_STYLES = {
  positive: { badge: 'bg-green-100 text-green-800 border-green-300', card: 'bg-green-50 border-green-200', icon: 'positive' },
  negative: { badge: 'bg-red-100 text-red-800 border-red-300', card: 'bg-red-50 border-red-200', icon: 'negative' },
  neutral:  { badge: 'bg-gray-100 text-gray-700 border-gray-300', card: 'bg-gray-50 border-gray-200', icon: 'neutral' },
  mixed:    { badge: 'bg-amber-100 text-amber-800 border-amber-300', card: 'bg-amber-50 border-amber-200', icon: 'mixed' },
};

const SENTIMENT_LABELS = {
  positive: 'Positive',
  negative: 'Negative',
  neutral: 'Neutral',
  mixed: 'Mixed',
};

function SentimentBadge({ sentiment }) {
  const s = SENTIMENT_STYLES[sentiment] || SENTIMENT_STYLES.neutral;
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium border ${s.badge}`}>
      {SENTIMENT_LABELS[sentiment] || sentiment}
    </span>
  );
}

export default function SummaryPanel({ summary, error }) {
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600 text-sm">
        {error}
      </div>
    );
  }

  if (!summary) return null;

  const overallStyle = SENTIMENT_STYLES[summary.overall_sentiment] || SENTIMENT_STYLES.neutral;

  return (
    <div className="bg-white border border-blue-200 rounded-xl shadow-md p-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-lg font-semibold text-blue-800">
          AI Summary
          {summary.periodLabel && (
            <span className="ml-2 text-sm font-normal text-blue-500">— {summary.periodLabel}</span>
          )}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">
            {summary.feedbackCount || summary.total_analyzed} feedback(s) analyzed
          </span>
          <SentimentBadge sentiment={summary.overall_sentiment} />
        </div>
      </div>

      {summary.key_themes?.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Key Themes</p>
          <div className="flex flex-wrap gap-2">
            {summary.key_themes.map((theme, i) => (
              <span
                key={i}
                className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full border border-blue-200"
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      )}

      {summary.categories?.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Categories</p>
          <div className="space-y-3">
            {summary.categories.map((cat, i) => {
              const style = SENTIMENT_STYLES[cat.sentiment] || SENTIMENT_STYLES.neutral;
              return (
                <div key={i} className={`border rounded-lg p-4 ${style.card}`}>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm text-gray-800">{cat.name}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-gray-500">{cat.count} item{cat.count !== 1 ? 's' : ''}</span>
                      <SentimentBadge sentiment={cat.sentiment} />
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">{cat.summary}</p>
                  {cat.feedbacks?.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {cat.feedbacks.map((fb, j) => (
                        <li key={j} className="text-xs text-gray-500 italic before:content-['\2022'] before:mr-1">
                          {fb}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <details className="text-xs text-gray-400 cursor-pointer">
        <summary className="hover:text-gray-600">View raw JSON</summary>
        <pre className="mt-2 bg-gray-50 border border-gray-200 rounded p-3 overflow-auto text-gray-600 text-xs">
          {JSON.stringify(summary, null, 2)}
        </pre>
      </details>
    </div>
  );
}
