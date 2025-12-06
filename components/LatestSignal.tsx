'use client';

import { Signal } from '@/types/dashboard';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { format } from 'date-fns';

interface LatestSignalProps {
  signal: Signal;
}

export default function LatestSignal({ signal }: LatestSignalProps) {
  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'BUY':
        return 'bg-green-500';
      case 'SELL':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getSignalText = (signal: string) => {
    switch (signal) {
      case 'BUY':
        return '🟢 BUY';
      case 'SELL':
        return '🔴 SELL';
      default:
        return '⚪ NO TRADE';
    }
  };

  const signalDate = new Date(signal.datetime);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium text-gray-600 mb-1">
            Latest Signal
          </h2>
          <div className="flex items-center gap-4">
            <span
              className={`px-4 py-2 rounded-lg text-white font-bold text-lg ${getSignalColor(
                signal.signal
              )}`}
            >
              {getSignalText(signal.signal)}
            </span>
            <div className="text-gray-600">
              <div className="text-sm">Price: {formatCurrency(signal.close)}</div>
              <div className="text-xs text-gray-500">
                {format(signalDate, 'PPpp')}
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-1">Prob UP</div>
            <div className="text-2xl font-bold text-green-600">
              {formatPercentage(signal.prob_up)}
            </div>
            <div className="w-32 bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${signal.prob_up * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-sm text-gray-600 mb-1">Prob DOWN</div>
            <div className="text-2xl font-bold text-red-600">
              {formatPercentage(signal.prob_down)}
            </div>
            <div className="w-32 bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-red-500 h-2 rounded-full"
                style={{ width: `${signal.prob_down * 100}%` }}
              ></div>
            </div>
          </div>

          {signal.regime !== undefined && (
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">Regime</div>
              <div className="text-2xl font-bold">
                {signal.regime === 1 ? '✅' : '❌'}
              </div>
              <div className="text-xs text-gray-500">
                {signal.regime === 1 ? 'Trending' : 'Sideways'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

