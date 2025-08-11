# Deployment Guide

This guide will help you deploy the AI Image Transformer application to Vercel.

## Prerequisites

- A Vercel account (free tier available)
- Git repository with your code
- Node.js 18+ for local development

## Quick Deploy to Vercel

### Option 1: Deploy Button (Recommended)

Click the deploy button to automatically deploy to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/image-transformer)

### Option 2: Manual Deployment

1. **Push to Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/image-transformer.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository

3. **Configure Build Settings**
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

## Environment Variables

Set these environment variables in your Vercel dashboard:

### Required Variables

```env
# Currently no API key required for Pollinations API
POLLINATIONS_API_KEY=your_api_key_here

# Your production URL
NEXT_PUBLIC_APP_URL=https://your-app-name.vercel.app
```

### Setting Environment Variables in Vercel

1. Go to your project dashboard on Vercel
2. Click on "Settings" tab
3. Click on "Environment Variables"
4. Add each variable:
   - Name: `POLLINATIONS_API_KEY`
   - Value: `your_api_key_here`
   - Environment: Production, Preview, Development

## Build Configuration

The application is already configured for Vercel deployment with:

- `next.config.ts` - Next.js configuration
- `vercel.json` - Vercel-specific settings
- `package.json` - Build scripts and dependencies

## Post-Deployment Steps

1. **Test the Application**
   - Visit your deployed URL
   - Test image upload functionality
   - Try different art styles
   - Verify download functionality

2. **Monitor Performance**
   - Check Vercel Analytics
   - Monitor function execution times
   - Watch for any errors in the dashboard

3. **Custom Domain (Optional)**
   - Go to project settings
   - Add your custom domain
   - Configure DNS settings

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check build logs in Vercel dashboard
   - Ensure all dependencies are in package.json
   - Verify TypeScript types are correct

2. **Environment Variables Not Working**
   - Ensure variables are set in Vercel dashboard
   - Check variable names match exactly
   - Redeploy after adding variables

3. **Image Upload Issues**
   - Verify file size limits (10MB max)
   - Check supported file types (JPEG, PNG, WebP)
   - Ensure proper error handling

4. **API Errors**
   - Check Pollinations API status
   - Verify image URLs are accessible
   - Monitor function logs

### Performance Optimization

1. **Image Optimization**
   - Use Next.js Image component for better performance
   - Implement proper image compression
   - Consider CDN for image hosting

2. **Caching**
   - Implement proper cache headers
   - Use Vercel's edge caching
   - Consider Redis for session storage

## Security Considerations

1. **API Keys**
   - Never commit API keys to repository
   - Use environment variables only
   - Rotate keys regularly

2. **File Upload Security**
   - Validate file types on server
   - Implement file size limits
   - Scan for malicious content

3. **Rate Limiting**
   - Implement API rate limiting
   - Monitor usage patterns
   - Set up alerts for unusual activity

## Monitoring and Analytics

1. **Vercel Analytics**
   - Enable Web Analytics
   - Monitor Core Web Vitals
   - Track user interactions

2. **Error Tracking**
   - Set up error monitoring (Sentry, LogRocket)
   - Monitor API failures
   - Track user feedback

## Scaling Considerations

1. **Function Limits**
   - Vercel functions have execution time limits
   - Consider serverless function optimization
   - Implement proper timeout handling

2. **Storage**
   - Temporary image storage considerations
   - Cleanup strategies for uploaded files
   - Consider external storage solutions

## Support

For deployment issues:
- Check Vercel documentation
- Review build logs
- Contact Vercel support if needed

For application issues:
- Check the GitHub repository
- Review error logs
- Submit issues on GitHub
