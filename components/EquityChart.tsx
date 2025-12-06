'use client';

import { EquityPoint } from '@/types/dashboard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

interface EquityChartProps {
  data: EquityPoint[];
}

export default function EquityChart({ data }: EquityChartProps) {
  // Format data for Recharts
  const chartData = data.map((point) => ({
    time: format(new Date(point.time), 'MMM dd HH:mm'),
    equity: point.equity,
    timestamp: point.time,
  }));

  // Calculate min/max for better visualization
  const values = data.map((d) => d.equity);
  const minEquity = Math.min(...values);
  const maxEquity = Math.max(...values);
  const range = maxEquity - minEquity;
  const yAxisDomain = [
    minEquity - range * 0.1,
    maxEquity + range * 0.1,
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="time"
          tick={{ fontSize: 12 }}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis
          domain={yAxisDomain}
          tick={{ fontSize: 12 }}
          tickFormatter={formatCurrency}
        />
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
          labelFormatter={(label) => `Time: ${label}`}
        />
        <Line
          type="monotone"
          dataKey="equity"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

