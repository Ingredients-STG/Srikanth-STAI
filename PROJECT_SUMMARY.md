# Next.js 15 Trading Dashboard - Project Summary

## ✅ What's Been Built

A complete **Next.js 15** real-time trading dashboard for monitoring BankNifty ML strategy performance.

### Core Features

1. **Real-Time Dashboard**
   - Auto-refreshes every 5 seconds
   - Shows latest trading signals with probabilities
   - Displays recent trades and performance metrics
   - Equity curve visualization

2. **Performance Metrics**
   - Total trades count
   - Win rate percentage
   - Profit factor
   - Total PnL
   - Max drawdown
   - Config version display

3. **Secure API Integration**
   - Server-side API proxy (`/api/dashboard`)
   - API keys never exposed to browser
   - Environment variable configuration

4. **AWS Amplify Ready**
   - `amplify.yml` configuration included
   - Environment variable documentation
   - Deployment guide provided

## 📁 Project Structure

```
frontend/
├── app/
│   ├── api/
│   │   └── dashboard/
│   │       └── route.ts          # API proxy (server-side)
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Main dashboard page
│   └── globals.css                # Global styles
├── components/
│   ├── DashboardStats.tsx         # Stats cards component
│   ├── LatestSignal.tsx           # Latest signal display
│   ├── RecentSignalsTable.tsx     # Signals table
│   ├── RecentTradesTable.tsx       # Trades table
│   └── EquityChart.tsx            # Equity curve chart (Recharts)
├── lib/
│   └── utils.ts                   # Formatting utilities
├── types/
│   └── dashboard.ts               # TypeScript type definitions
├── amplify.yml                    # AWS Amplify config
├── next.config.ts                 # Next.js config
├── tailwind.config.ts             # Tailwind CSS config
├── package.json                   # Dependencies
├── README.md                      # Project documentation
└── DEPLOYMENT.md                  # Deployment guide
```

## 🔧 Backend Integration

### Lambda Function Created

**File:** `lambda_dashboard_api.py` (in project root)

This Lambda function:
- Queries DynamoDB for signals, trades, and equity data
- Calculates performance statistics
- Returns JSON response for dashboard

**Deployment:**
1. Deploy Lambda: `SRISTAI-DashboardAPI`
2. Create API Gateway endpoint: `GET /dashboard/summary`
3. Set environment variable: `TABLE_NAME=SRISTAI-BankNifty5m`

### API Response Format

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

## 🚀 Quick Start

### Local Development

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Edit .env.local with your API Gateway URL
npm run dev
# Open http://localhost:3000
```

### AWS Amplify Deployment

1. Push code to GitHub
2. Connect repo to AWS Amplify
3. Set environment variables in Amplify Console
4. Deploy!

See `DEPLOYMENT.md` for detailed instructions.

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `API_BASE_URL` | Backend API Gateway URL | Yes |
| `API_KEY` | API Gateway x-api-key | No |
| `CONFIG_VERSION` | Strategy config version | Yes |
| `NEXT_PUBLIC_DASHBOARD_NAME` | Dashboard title | Yes |

**Note:** Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Others are server-side only.

## 📊 Dashboard Components

### DashboardStats
- 6 stat cards showing key metrics
- Color-coded based on performance
- Responsive grid layout

### LatestSignal
- Large display of latest signal (BUY/SELL/NO_TRADE)
- Probability bars for UP/DOWN
- Price and timestamp
- Regime indicator

### RecentSignalsTable
- Table of last 10 signals
- Shows time, signal type, price, probabilities
- Color-coded badges

### RecentTradesTable
- Table of last 20 trades
- Entry/exit times, side (LONG/SHORT), PnL
- Color-coded PnL (green/red)

### EquityChart
- Line chart using Recharts
- Shows equity curve over time
- Responsive and interactive

## 🎨 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** (charts)
- **date-fns** (date formatting)

## ✅ Build Status

- ✅ TypeScript compilation: Success
- ✅ Next.js build: Success
- ✅ Linting: Success
- ✅ All dependencies installed

## 📝 Next Steps

1. **Deploy Backend Lambda**
   - Deploy `lambda_dashboard_api.py` to AWS
   - Create API Gateway endpoint
   - Test API endpoint

2. **Deploy Frontend**
   - Push to GitHub
   - Connect to AWS Amplify
   - Set environment variables
   - Deploy

3. **Verify**
   - Test dashboard loads
   - Verify API calls work
   - Check real-time updates

4. **Optional Enhancements**
   - Add WebSocket for true real-time (instead of polling)
   - Add authentication
   - Add more charts/metrics
   - Add export functionality

## 🐛 Troubleshooting

### Build Errors
- Check Node.js version (18+)
- Run `npm install` again
- Clear `.next` folder

### API Errors
- Verify `API_BASE_URL` is correct
- Check API Gateway CORS settings
- Verify Lambda has DynamoDB permissions

### Environment Variables
- Ensure `NEXT_PUBLIC_*` prefix for browser variables
- Restart dev server after changing `.env.local`

---

**Status:** ✅ Ready for deployment!

