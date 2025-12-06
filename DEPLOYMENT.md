# Deployment Guide - AWS Amplify

This guide walks you through deploying the Next.js dashboard to AWS Amplify.

## Prerequisites

1. AWS Account with Amplify access
2. GitHub repository (or GitLab/Bitbucket)
3. Backend API Gateway endpoint ready

## Step 1: Push Code to GitHub

```bash
cd frontend
git init
git add .
git commit -m "Initial commit: Next.js 15 dashboard"
git remote add origin https://github.com/isrikanth87/Srikanth-STAI.git
git branch -M main
git push -u origin main
```

## Step 2: Create Amplify App

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click "New app" → "Host web app"
3. Select "GitHub" (or your Git provider)
4. Authorize AWS Amplify to access your GitHub account
5. Select repository: `isrikanth87/Srikanth-STAI`
6. Select branch: `main`
7. Click "Next"

## Step 3: Configure Build Settings

Amplify should auto-detect Next.js. Verify these settings:

**Build settings** (`amplify.yml` is already in the repo):
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

## Step 4: Set Environment Variables

In Amplify Console → App Settings → Environment variables, add:

| Variable Name | Value | Description |
|---------------|-------|-------------|
| `API_BASE_URL` | `https://your-api.execute-api.eu-west-2.amazonaws.com/prod` | Backend API Gateway URL |
| `API_KEY` | `your-api-key` | API Gateway x-api-key (if required) |
| `CONFIG_VERSION` | `v1_live_0.62_5bars` | Strategy config version |
| `NEXT_PUBLIC_DASHBOARD_NAME` | `BNF Quant Dashboard` | Dashboard title |

**Important Notes:**
- `NEXT_PUBLIC_*` variables are exposed to the browser
- Other variables are server-side only (secure)
- Update `API_BASE_URL` with your actual API Gateway URL

## Step 5: Deploy Backend Lambda (Dashboard API)

Before deploying the frontend, ensure your backend Lambda is deployed:

```bash
# From project root
python deploy_lambda_functions.py
```

Or manually deploy `lambda_dashboard_api.py`:

1. Create Lambda function: `SRISTAI-DashboardAPI`
2. Set handler: `lambda_dashboard_api.lambda_handler`
3. Set environment variables:
   - `TABLE_NAME`: `SRISTAI-BankNifty5m`
4. Attach IAM role with DynamoDB read permissions
5. Create API Gateway endpoint:
   - Method: `GET`
   - Path: `/dashboard/summary`
   - Integration: Lambda Proxy
   - Enable CORS

## Step 6: Deploy Frontend

1. In Amplify Console, click "Save and deploy"
2. Wait for build to complete (~5-10 minutes)
3. Your dashboard will be available at: `https://main.xxxxx.amplifyapp.com`

## Step 7: Verify Deployment

1. Open the Amplify app URL
2. Check browser console for errors
3. Verify API calls are working (check Network tab)
4. Confirm dashboard shows real-time data

## Troubleshooting

### Build Fails

- Check build logs in Amplify Console
- Verify `package.json` dependencies are correct
- Ensure `amplify.yml` is in the repo root

### API Errors

- Verify `API_BASE_URL` is correct
- Check API Gateway CORS settings
- Verify Lambda function is deployed and has correct permissions

### Environment Variables Not Working

- `NEXT_PUBLIC_*` variables must be prefixed to be exposed to browser
- Server-side variables (without prefix) are only available in API routes

### CORS Issues

- Ensure API Gateway has CORS enabled
- Check Lambda response includes CORS headers (already in `lambda_dashboard_api.py`)

## Custom Domain (Optional)

1. In Amplify Console → Domain management
2. Add custom domain
3. Configure DNS records as instructed
4. SSL certificate is automatically provisioned

## Continuous Deployment

- Every push to `main` branch triggers automatic deployment
- Preview deployments available for pull requests (if enabled)

## Monitoring

- View build logs in Amplify Console
- Check CloudWatch logs for Lambda errors
- Monitor API Gateway metrics

## Rollback

If deployment fails:
1. Go to Amplify Console → Deployments
2. Select previous successful deployment
3. Click "Redeploy this version"

---

**Next Steps:**
- Set up CloudWatch alarms for API errors
- Configure custom domain
- Enable Amplify preview deployments for PRs

