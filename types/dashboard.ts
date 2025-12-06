/**
 * Type definitions for dashboard data
 */

export interface Signal {
  datetime: string;
  signal: 'BUY' | 'SELL' | 'NO_TRADE';
  prob_up: number;
  prob_down: number;
  close: number;
  regime?: number;
}

export interface Trade {
  entry_time: string;
  exit_time: string;
  pnl: number;
  side: 'LONG' | 'SHORT';
}

export interface EquityPoint {
  time: string;
  equity: number;
}

export interface DashboardStats {
  totalTrades: number;
  winRate: number;
  profitFactor: number;
  maxDrawdown: number;
  totalPnL: number;
}

export interface DashboardData {
  signals: Signal[];
  trades: Trade[];
  equity: EquityPoint[];
  stats: DashboardStats;
}

