'use client';

import { useState } from 'react';

const ACCENT = 'text-blue-400';

export default function PortfolioAnalyzerPage() {
  const [totalValue, setTotalValue] = useState('');
  const [stocks, setStocks] = useState('');
  const [bonds, setBonds] = useState('');
  const [cash, setCash] = useState('');
  const [realEstate, setRealEstate] = useState('');
  const [crypto, setCrypto] = useState('');
  const [risk, setRisk] = useState('moderate');
  const [age, setAge] = useState('');
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalValue, stocks, bonds, cash, realEstate, crypto, risk, age, goal }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data.result);
    } catch {
      setError('Failed to generate analysis. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className={`text-4xl font-bold ${ACCENT} mb-2`}>AI Portfolio Analyzer</h1>
          <p className="text-gray-400">Rebalance your investments and analyze risk exposure</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Total Portfolio Value ($)</label>
            <input type="number" value={totalValue} onChange={e => setTotalValue(e.target.value)} placeholder="e.g. 250000"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Stocks ($)</label>
              <input type="number" value={stocks} onChange={e => setStocks(e.target.value)} placeholder="e.g. 120000"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Bonds ($)</label>
              <input type="number" value={bonds} onChange={e => setBonds(e.target.value)} placeholder="e.g. 60000"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Cash ($)</label>
              <input type="number" value={cash} onChange={e => setCash(e.target.value)} placeholder="e.g. 20000"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Real Estate ($)</label>
              <input type="number" value={realEstate} onChange={e => setRealEstate(e.target.value)} placeholder="e.g. 40000"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Crypto ($)</label>
            <input type="number" value={crypto} onChange={e => setCrypto(e.target.value)} placeholder="e.g. 10000"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Age</label>
            <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="e.g. 40"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Risk Tolerance</label>
            <select value={risk} onChange={e => setRisk(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500">
              <option value="conservative">Conservative</option>
              <option value="moderate">Moderate</option>
              <option value="aggressive">Aggressive</option>
              <option value="very_aggressive">Very Aggressive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Investment Goal</label>
            <input type="text" value={goal} onChange={e => setGoal(e.target.value)} placeholder="e.g. Retirement at 60, buy property"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors">
            {loading ? 'Analyzing Portfolio...' : 'Analyze & Rebalance Portfolio'}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm mb-6">{error}</div>}

        {result && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h2 className={`text-lg font-semibold ${ACCENT} mb-4`}>Portfolio Analysis & Rebalancing Plan</h2>
            <div className="prose prose-invert prose-blue max-w-none text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
