# SRISTAI BankNifty Trading Dashboard

A real-time Next.js 15 dashboard for monitoring BankNifty ML trading strategy performance.

## Features

- 📊 Real-time dashboard with auto-refresh (5 seconds)
- 📈 Live equity curve visualization
- 🎯 Latest trading signals with probabilities
- 💰 Recent trades table
- 📉 Performance metrics (win rate, profit factor, drawdown)
- 🔒 Secure API proxy (API keys never exposed to browser)

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** (for equity curve)
- **AWS Amplify** (deployment)

## Setup

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.local.example .env.local
```

3. Update `.env.local` with your API Gateway URL and credentials:
```env
API_BASE_URL=https://your-api-gateway-url.execute-api.eu-west-2.amazonaws.com/prod
API_KEY=your-api-key-if-needed
CONFIG_VERSION=v1_live_0.62_5bars
NEXT_PUBLIC_DASHBOARD_NAME=BNF Quant Dashboard
```

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

### AWS Amplify Deployment

1. Connect your GitHub repo to AWS Amplify
2. Set environment variables in Amplify Console:
   - `API_BASE_URL`
   - `API_KEY` (if needed)
   - `CONFIG_VERSION`
   - `NEXT_PUBLIC_DASHBOARD_NAME`
3. Deploy automatically on push to `main` branch

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `API_BASE_URL` | Backend API Gateway base URL | Yes |
| `API_KEY` | API Gateway x-api-key (if required) | No |
| `CONFIG_VERSION` | Strategy configuration version | Yes |
| `NEXT_PUBLIC_DASHBOARD_NAME` | Dashboard title (exposed to browser) | Yes |

## API Endpoints

### Backend API (via API Gateway)

- `GET /dashboard/summary` - Returns dashboard data

### Frontend API Routes

- `GET /api/dashboard` - Proxies to backend API (server-side)

## Project Structure

```
frontend/
├── app/
│   ├── api/
│   │   └── dashboard/
│   │       └── route.ts          # API proxy route
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Dashboard page
│   └── globals.css                # Global styles
├── components/
│   ├── DashboardStats.tsx         # Stats cards
│   ├── LatestSignal.tsx           # Latest signal display
│   ├── RecentSignalsTable.tsx     # Signals table
│   ├── RecentTradesTable.tsx      # Trades table
│   └── EquityChart.tsx            # Equity curve chart
├── lib/
│   └── utils.ts                   # Utility functions
├── types/
│   └── dashboard.ts               # TypeScript types
├── amplify.yml                    # Amplify config
├── next.config.ts                 # Next.js config
└── package.json                   # Dependencies

```

## Backend API Format

The backend API should return:

```json
{
  "signals": [
    {
      "datetime": "2025-12-05T15:25:00Z",
      "signal": "BUY",
      "prob_up": 0.71,
      "prob_down": 0.29,
      "close": 59735.8,
      "regime": 1
    }
  ],
  "trades": [
    {
      "entry_time": "2025-12-05T14:00:00Z",
      "exit_time": "2025-12-05T14:25:00Z",
      "pnl": 167.1,
      "side": "LONG"
    }
  ],
  "equity": [
    { "time": "2025-12-01T09:15:00Z", "equity": 100000 },
    { "time": "2025-12-05T15:25:00Z", "equity": 101222 }
  ],
  "stats": {
    "totalTrades": 33,
    "winRate": 0.758,
    "profitFactor": 11.06,
    "maxDrawdown": 506.25,
    "totalPnL": 6326.0
  }
}
```

## Development

- Auto-refresh: Dashboard polls backend every 5 seconds
- Error handling: Shows error messages and retry button
- Loading states: Shows spinner while fetching initial data
- Responsive: Works on mobile, tablet, and desktop

## License

Private - SRISTAI BankNifty ML Project
