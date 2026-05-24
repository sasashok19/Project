import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

const PERIOD_OPTIONS = [
  { value: '7d',  label: 'Last 7 Days' },
  { value: '1m',  label: 'Last 1 Month' },
  { value: '3m',  label: 'Last 3 Months' },
  { value: '6m',  label: 'Last 6 Months' },
  { value: 'ytd', label: 'Year to Date' },
];

function Bar({ label, count, percent, colorBar, colorText }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`text-xs font-medium w-16 capitalize ${colorText}`}>{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-2.5 rounded-full transition-all duration-500 ${colorBar}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className={`text-xs ${colorText} w-20 text-right tabular-nums`}>
        {count} <span className="text-gray-400">({percent}%)</span>
      </span>
    </div>
  );
}

export default function SentimentIndicator() {
  const [period, setPeriod] = useState('3m');
  const [data, setData] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [errorCount, setErrorCount] = useState(0);
  const consecutiveErrors = useRef(0);

  useEffect(() => {
    setInitialLoading(true);
    consecutiveErrors.current = 0;
    setErrorCount(0);
    let active = true;

    const fetchSentiment = async () => {
      try {
        const { data: result } = await axios.get(`${API_URL}/api/feedbacks/sentiment?period=${period}`);
        if (!active) return;
        setData(result);
        consecutiveErrors.current = 0;
        setErrorCount(0);
      } catch {
        if (!active) return;
        consecutiveErrors.current += 1;
        setErrorCount(consecutiveErrors.current);
      } finally {
        if (active) setInitialLoading(false);
      }
    };

    fetchSentiment();
    const interval = setInterval(fetchSentiment, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [period]);

  const showError = errorCount >= 3 && !data;

  return (
    <div className="bg-white rounded-xl shadow-md p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Live Sentiment
        </h3>
        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          {PERIOD_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {initialLoading && !data ? (
        <p className="text-sm text-gray-400 animate-pulse py-2">Loading sentiment data…</p>
      ) : showError ? (
        <p className="text-sm text-gray-400 py-2">Sentiment data unavailable.</p>
      ) : data ? (
        <>
          <div className="space-y-2.5">
            <Bar
              label="positive"
              count={data.positive}
              percent={data.positivePercent}
              colorBar="bg-green-500"
              colorText="text-green-700"
            />
            <Bar
              label="negative"
              count={data.negative}
              percent={data.negativePercent}
              colorBar="bg-red-500"
              colorText="text-red-700"
            />
            <Bar
              label="neutral"
              count={data.neutral}
              percent={data.neutralPercent}
              colorBar="bg-gray-400"
              colorText="text-gray-600"
            />
          </div>

          <p className="text-xs text-gray-500 mt-3">
            {data.total} feedback{data.total !== 1 ? 's' : ''} in {data.periodLabel}
          </p>
          {data.unclassified > 0 && (
            <p className="text-xs text-gray-400 mt-0.5">
              (+ {data.unclassified} not yet classified)
            </p>
          )}
        </>
      ) : null}
    </div>
  );
}
