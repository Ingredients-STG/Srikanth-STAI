'use client';

import { Trade } from '@/types/dashboard';
import { formatCurrency } from '@/lib/utils';
import { format } from 'date-fns';

interface RecentTradesTableProps {
  trades: Trade[];
}

export default function RecentTradesTable({ trades }: RecentTradesTableProps) {
  const getPnLColor = (pnl: number) => {
    return pnl >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const getSideBadge = (side: string) => {
    return side === 'LONG' ? (
      <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
        LONG
      </span>
    ) : (
      <span className="px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
        SHORT
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Entry Time
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Exit Time
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Side
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              PnL
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {trades.map((trade, index) => {
            const entryDate = new Date(trade.entry_time);
            const exitDate = new Date(trade.exit_time);
            return (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {format(entryDate, 'PPp')}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {format(exitDate, 'PPp')}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {getSideBadge(trade.side)}
                </td>
                <td
                  className={`px-4 py-3 whitespace-nowrap text-sm font-medium ${getPnLColor(
                    trade.pnl
                  )}`}
                >
                  {formatCurrency(trade.pnl)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

