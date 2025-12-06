'use client';

import { Signal } from '@/types/dashboard';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { format } from 'date-fns';

interface RecentSignalsTableProps {
  signals: Signal[];
}

export default function RecentSignalsTable({ signals }: RecentSignalsTableProps) {
  const getSignalBadge = (signal: string) => {
    const styles = {
      BUY: 'bg-green-100 text-green-800',
      SELL: 'bg-red-100 text-red-800',
      NO_TRADE: 'bg-gray-100 text-gray-800',
    };
    return (
      <span
        className={`px-2 py-1 rounded text-xs font-medium ${
          styles[signal as keyof typeof styles] || styles.NO_TRADE
        }`}
      >
        {signal}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Time
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Signal
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Price
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Prob UP
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Prob DOWN
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {signals.map((signal, index) => {
            const signalDate = new Date(signal.datetime);
            return (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {format(signalDate, 'HH:mm:ss')}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {getSignalBadge(signal.signal)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                  {formatCurrency(signal.close)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-green-600 font-medium">
                  {formatPercentage(signal.prob_up)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-red-600 font-medium">
                  {formatPercentage(signal.prob_down)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

