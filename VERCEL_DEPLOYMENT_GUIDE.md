# Vercel Deployment Guide - BZN Gateway Suites

## Prerequisites
- Vercel CLI installed (`npm i -g vercel`)
- Node.js 18+ installed
- GitHub account with your repository

## Local Setup

1. Install dependencies:
```bash
npm install
```

2. Test local build:
```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1: Using Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Configure environment variables:
   - `NODE_ENV=production` (already set in vercel.json)
5. Click "Deploy"

### Option 2: Using Vercel CLI
```bash
# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Or deploy to preview first
vercel
```

## Environment Variables

Add these in Vercel Project Settings > Environment Variables:
- `NODE_ENV`: `production`
- Any API endpoints or secrets your app needs

## Build Settings

- **Build Command**: `npm run build`
- **Output Directory**: `dist/public`
- **Install Command**: `npm install`

## Troubleshooting

### Issue: 404 errors on page refresh
**Solution**: The rewrites are configured in `vercel.json` to handle SPA routing.

### Issue: Build failures
**Solution**: Check Node.js version compatibility. Use Node 18 or later.

### Issue: Missing environment variables
**Solution**: Ensure all environment variables are set in Vercel project settings.

## Post-Deployment

1. Test your site thoroughly
2. Monitor logs in Vercel dashboard
3. Set up automatic deployments by pushing to your main branch

## Rollback

If something goes wrong:
```bash
vercel rollback
```

## Support

For more information:
- [Vercel Docs](https://vercel.com/docs)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
