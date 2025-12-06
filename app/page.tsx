'use client';

import { useEffect, useState } from 'react';
import DashboardStats from '@/components/DashboardStats';
import LatestSignal from '@/components/LatestSignal';
import RecentSignalsTable from '@/components/RecentSignalsTable';
import RecentTradesTable from '@/components/RecentTradesTable';
import EquityChart from '@/components/EquityChart';
import { DashboardData } from '@/types/dashboard';

const REFRESH_INTERVAL = 5000; // 5 seconds

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/dashboard');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData = await response.json();
      setData(jsonData);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchDashboardData();

    // Set up polling
    const interval = setInterval(fetchDashboardData, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  if (loading && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-4">⚠️ Error</div>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            {process.env.NEXT_PUBLIC_DASHBOARD_NAME || 'BNF Quant Dashboard'}
          </h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
            <span>Config: {process.env.CONFIG_VERSION || 'N/A'}</span>
            {lastUpdate && (
              <span>
                Last updated: {lastUpdate.toLocaleTimeString()}
              </span>
            )}
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Live
            </span>
          </div>
        </div>

        {/* Stats Cards */}
        {data?.stats && <DashboardStats stats={data.stats} />}

        {/* Latest Signal */}
        {data?.signals && data.signals.length > 0 && (
          <div className="mb-6">
            <LatestSignal signal={data.signals[0]} />
          </div>
        )}

        {/* Charts and Tables Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Equity Chart */}
          {data?.equity && data.equity.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Equity Curve</h2>
              <EquityChart data={data.equity} />
            </div>
          )}

          {/* Recent Signals */}
          {data?.signals && data.signals.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Recent Signals</h2>
              <RecentSignalsTable signals={data.signals.slice(0, 10)} />
            </div>
          )}
        </div>

        {/* Recent Trades */}
        {data?.trades && data.trades.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Trades</h2>
            <RecentTradesTable trades={data.trades.slice(0, 20)} />
          </div>
        )}

        {/* Error Banner (if error but data exists) */}
        {error && data && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800 text-sm">
              ⚠️ Warning: {error}. Showing cached data.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
