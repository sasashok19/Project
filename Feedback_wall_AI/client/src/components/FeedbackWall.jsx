function timeAgo(dateStr) {
  const date = new Date(dateStr + (dateStr.endsWith('Z') ? '' : 'Z'));
  const diffSecs = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSecs < 60) return `${diffSecs}s ago`;
  const diffMins = Math.floor(diffSecs / 60);
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return `${Math.floor(diffHrs / 24)}d ago`;
}

const CARD_COLORS = [
  'bg-yellow-100 border-yellow-300',
  'bg-pink-100 border-pink-300',
  'bg-green-100 border-green-300',
  'bg-blue-100 border-blue-300',
  'bg-purple-100 border-purple-300',
  'bg-orange-100 border-orange-300',
];

const SENTIMENT_STYLES = {
  positive: 'bg-green-200 text-green-800',
  negative: 'bg-red-200 text-red-800',
  neutral:  'bg-gray-200 text-gray-600',
};

const SENTIMENT_EMOJI = {
  positive: '😊',
  negative: '😞',
  neutral:  '😐',
};

export default function FeedbackWall({ feedbacks }) {
  if (feedbacks.length === 0) {
    return (
      <div className="text-center text-gray-400 py-16 bg-white rounded-xl shadow-sm">
        No feedbacks yet. Be the first to post!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {feedbacks.map((fb, i) => (
        <div
          key={fb.id}
          className={`border rounded-xl p-4 shadow-sm ${CARD_COLORS[i % CARD_COLORS.length]}`}
        >
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="font-semibold text-gray-800 truncate">{fb.name}</p>
            {fb.sentiment && (
              <span className={`shrink-0 inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${SENTIMENT_STYLES[fb.sentiment] ?? 'bg-gray-200 text-gray-600'}`}>
                {SENTIMENT_EMOJI[fb.sentiment]} {fb.sentiment}
              </span>
            )}
          </div>
          <p className="text-gray-700 mt-1 text-sm break-words whitespace-pre-wrap">{fb.message}</p>
          <p className="text-xs text-gray-400 mt-3">{timeAgo(fb.created_at)}</p>
        </div>
      ))}
    </div>
  );
}
