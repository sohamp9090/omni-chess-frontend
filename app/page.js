'use client';
import { useState } from 'react';

export default function Home() {
  const [username, setUsername] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyze = async () => {
    if (!username) return;
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch(`http://localhost:8000/analyze/${username}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setData(json);
    } catch (e) {
      setError('Could not analyze player. Make sure the username exists on Lichess.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-3">♟ Omni-Chess</h1>
          <p className="text-gray-400 text-lg">Chess analytics and player profiling platform</p>
        </div>

        {/* Search Bar */}
        <div className="flex gap-3 mb-10">
          <input
            type="text"
            placeholder="Enter Lichess username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && analyze()}
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 text-lg"
          />
          <button
            onClick={analyze}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900 border border-red-700 rounded-lg p-4 mb-6 text-red-200">
            {error}
          </div>
        )}

        {/* Results */}
        {data && (
          <div className="space-y-6">

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Games', value: data.total_games },
                { label: 'Win Rate', value: `${data.win_rate}%` },
                { label: 'Wins', value: data.wins },
                { label: 'Losses', value: data.losses },
              ].map((stat) => (
                <div key={stat.label} className="bg-gray-800 rounded-xl p-5 text-center border border-gray-700">
                  <div className="text-3xl font-bold text-blue-400">{stat.value}</div>
                  <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Player Info */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 text-blue-400">Player Profile — {data.username}</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-400">Favorite color:</span> <span className="text-white capitalize">{data.favorite_color}</span></div>
                <div><span className="text-gray-400">Most played speed:</span> <span className="text-white capitalize">{data.most_played_speed}</span></div>
              </div>
            </div>

            {/* Top Openings */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 text-blue-400">Top Openings</h2>
              <div className="space-y-3">
                {Object.entries(data.top_openings).map(([opening, count]) => (
                  <div key={opening} className="flex justify-between items-center">
                    <span className="text-gray-300 text-sm">{opening}</span>
                    <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded-full text-xs">{count} games</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Opening Win Rates */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4 text-blue-400">Opening Win Rates</h2>
              <div className="space-y-3">
                {Object.entries(data.opening_win_rates)
                  .sort((a, b) => b[1] - a[1])
                  .map(([opening, rate]) => (
                  <div key={opening}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{opening}</span>
                      <span className={rate >= 50 ? 'text-green-400' : 'text-red-400'}>{rate}%</span>
                    </div>
                    <div className="bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${rate >= 50 ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}