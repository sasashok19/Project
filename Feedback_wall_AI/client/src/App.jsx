import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';
import FeedbackForm from './components/FeedbackForm';
import FeedbackWall from './components/FeedbackWall';
import SummaryPanel from './components/SummaryPanel';
import SentimentIndicator from './components/SentimentIndicator';

export default function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState('');
  const [period, setPeriod] = useState('3m');

  const fetchFeedbacks = useCallback(async () => {
    try {
      const { data } = await axios.get(`${API_URL}/api/feedbacks`);
      setFeedbacks(data);
    } catch {
      // silent fail on background polling
    }
  }, []);

  useEffect(() => {
    fetchFeedbacks();
    const interval = setInterval(fetchFeedbacks, 5000);
    return () => clearInterval(interval);
  }, [fetchFeedbacks]);

  const handleNewFeedback = (feedback) => {
    setFeedbacks(prev => [feedback, ...prev]);
  };

  const handleSummarize = async () => {
    setSummaryLoading(true);
    setSummaryError('');
    setSummary(null);
    try {
      const { data } = await axios.get(`${API_URL}/api/feedbacks/summarize?period=${period}`);
      setSummary(data);
    } catch (err) {
      setSummaryError(err.response?.data?.error || 'Failed to summarize feedbacks.');
    } finally {
      setSummaryLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="bg-amber-400 shadow-md py-6 px-4 text-center">
        <h1 className="text-3xl font-bold text-amber-900">Feedback Wall</h1>
        <p className="text-amber-800 mt-1 text-sm">Share your thoughts — no login needed</p>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <FeedbackForm onSubmit={handleNewFeedback} />

        <SentimentIndicator />

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-700">
            Recent Feedbacks
            {feedbacks.length > 0 && (
              <span className="ml-2 text-sm font-normal text-gray-400">({feedbacks.length})</span>
            )}
          </h2>
          <div className="flex items-center gap-2">
            <select
              value={period}
              onChange={e => { setPeriod(e.target.value); setSummary(null); setSummaryError(''); }}
              disabled={summaryLoading}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="7d">Last 7 Days</option>
              <option value="1m">Last 1 Month</option>
              <option value="3m">Last 3 Months</option>
              <option value="6m">Last 6 Months</option>
              <option value="ytd">Year to Date</option>
            </select>
            <button
              onClick={handleSummarize}
              disabled={summaryLoading || feedbacks.length === 0}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {summaryLoading ? 'Analyzing...' : 'Summarize'}
            </button>
          </div>
        </div>

        {(summary || summaryError) && (
          <SummaryPanel summary={summary} error={summaryError} />
        )}

        <FeedbackWall feedbacks={feedbacks} />
      </main>
    </div>
  );
}
