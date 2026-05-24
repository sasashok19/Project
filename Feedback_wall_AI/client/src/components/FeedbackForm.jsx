import { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

export default function FeedbackForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [reasons, setReasons] = useState([]);
  const [acknowledgement, setAcknowledgement] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setReasons([]);
    setAcknowledgement('');
    if (!message.trim()) {
      setError('Message is required.');
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await axios.post(`${API_URL}/api/feedbacks`, { name, message });
      onSubmit(data);
      setAcknowledgement(data.acknowledgement || '');
      setName('');
      setMessage('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit feedback.');
      setReasons(err.response?.data?.reasons || []);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Post Your Feedback</h2>

      {acknowledgement && (
        <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-green-800">
          <p className="font-semibold mb-1">Thanks for your feedback!</p>
          <p>{acknowledgement}</p>
          <button
            onClick={() => setAcknowledgement('')}
            className="text-xs text-green-600 mt-2 underline hover:text-green-800"
          >
            Dismiss
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your name (optional)"
          value={name}
          onChange={e => setName(e.target.value)}
          maxLength={50}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <textarea
          placeholder="Your feedback... (required, max 280 characters)"
          value={message}
          onChange={e => setMessage(e.target.value)}
          maxLength={280}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
        />

        {error && (
          <div>
            <p className="text-red-500 text-sm font-medium">{error}</p>
            {reasons.length > 0 && (
              <ul className="mt-1 text-red-500 text-sm list-disc list-inside space-y-0.5">
                {reasons.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            )}
          </div>
        )}

        <div className="flex justify-between items-center">
          <span className={`text-xs ${message.length >= 260 ? 'text-red-400' : 'text-gray-400'}`}>
            {message.length}/280
          </span>
          <button
            type="submit"
            disabled={submitting}
            className="bg-amber-400 hover:bg-amber-500 disabled:bg-amber-200 text-amber-900 font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            {submitting ? 'Posting...' : 'Post Feedback'}
          </button>
        </div>
      </form>
    </div>
  );
}
