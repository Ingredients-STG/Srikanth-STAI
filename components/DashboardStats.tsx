'use client';

import { DashboardStats as StatsType } from '@/types/dashboard';
import { formatNumber, formatCurrency, formatPercentage } from '@/lib/utils';

interface DashboardStatsProps {
  stats: StatsType;
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  const cards = [
    {
      label: 'Total Trades',
      value: formatNumber(stats.totalTrades),
      icon: '📊',
      color: 'bg-blue-500',
    },
    {
      label: 'Win Rate',
      value: formatPercentage(stats.winRate),
      icon: '✅',
      color: stats.winRate >= 0.7 ? 'bg-green-500' : 'bg-yellow-500',
    },
    {
      label: 'Profit Factor',
      value: stats.profitFactor.toFixed(2),
      icon: '💰',
      color: stats.profitFactor >= 2 ? 'bg-green-500' : 'bg-yellow-500',
    },
    {
      label: 'Total PnL',
      value: formatCurrency(stats.totalPnL),
      icon: '📈',
      color: stats.totalPnL >= 0 ? 'bg-green-500' : 'bg-red-500',
    },
    {
      label: 'Max Drawdown',
      value: formatCurrency(Math.abs(stats.maxDrawdown)),
      icon: '📉',
      color: 'bg-red-500',
    },
    {
      label: 'Config Version',
      value: process.env.CONFIG_VERSION || 'N/A',
      icon: '⚙️',
      color: 'bg-gray-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">{card.icon}</span>
            <div className={`w-3 h-3 rounded-full ${card.color}`}></div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {card.value}
          </div>
          <div className="text-sm text-gray-600">{card.label}</div>
        </div>
      ))}
    </div>
  );
}

