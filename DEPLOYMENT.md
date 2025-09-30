# Deployment Guide - AI Interview Assistant

## Quick Deploy Options

### 1. Vercel (Recommended)

**Steps:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add Environment Variable:
   - Name: `VITE_GEMINI_API_KEY`
   - Value: Your Gemini API key
7. Click "Deploy"

**Custom Domain:**
- Go to Project Settings → Domains
- Add your custom domain
- Update DNS records as instructed

---

### 2. Netlify

**Steps:**
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Add Environment Variable:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: Your API key
7. Click "Deploy site"

**Continuous Deployment:**
- Automatically deploys on every push to main branch

---

### 3. GitHub Pages

**Steps:**
1. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
  server: {
    port: 3000,
    open: true
  }
})
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in repository settings

---

### 4. Docker

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Build & Run:**
```bash
docker build -t ai-interview-assistant .
docker run -p 80:80 ai-interview-assistant
```

---

## Environment Variables

### Required
- `VITE_GEMINI_API_KEY`: Your Google Gemini API key

### Optional
- `VITE_APP_NAME`: Custom app name
- `VITE_API_TIMEOUT`: API timeout in ms (default: 30000)

---

## Build Optimization

### 1. Production Build
```bash
npm run build
```

### 2. Preview Production Build
```bash
npm run preview
```

### 3. Analyze Bundle Size
```bash
npm install --save-dev rollup-plugin-visualizer
```

Add to `vite.config.js`:
```javascript
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({ open: true })
  ]
})
```

---

## Performance Optimization

### 1. Code Splitting
Already implemented with React Router lazy loading.

### 2. Image Optimization
- Use WebP format for images
- Compress images before deployment
- Use CDN for static assets

### 3. Caching Strategy
Add to `public/_headers` (Netlify):
```
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.js
  Cache-Control: public, max-age=31536000, immutable

/*.css
  Cache-Control: public, max-age=31536000, immutable
```

---

## Security Considerations

### 1. API Key Protection
- Never commit `.env` to version control
- Use environment variables in deployment
- Rotate keys periodically

### 2. Content Security Policy
Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'; 
               connect-src 'self' https://generativelanguage.googleapis.com;">
```

### 3. HTTPS
- Always use HTTPS in production
- Most platforms (Vercel, Netlify) provide free SSL

---

## Monitoring & Analytics

### 1. Error Tracking (Optional)
Install Sentry:
```bash
npm install @sentry/react
```

Configure in `main.jsx`:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.MODE,
});
```

### 2. Performance Monitoring
Use Lighthouse CI or Web Vitals:
```bash
npm install web-vitals
```

---

## Backup & Recovery

### 1. Data Export
Users can export their data from browser localStorage:
```javascript
// In browser console
const data = localStorage.getItem('persist:ai-interview-assistant');
console.log(data);
```

### 2. Database Backup (Future)
If you add a backend:
- Automated daily backups
- Point-in-time recovery
- Geo-redundant storage

---

## Scaling Considerations

### Current Architecture
- **Client-side only**: No backend required
- **Stateless**: Each session independent
- **Scalable**: No server resources needed

### Future Scaling Options
1. **Add Backend API**
   - Real-time collaboration
   - Centralized data storage
   - Multi-device sync

2. **WebSocket Integration**
   - Live interviewer-candidate chat
   - Real-time dashboard updates
   - Collaborative features

3. **Database Integration**
   - PostgreSQL for structured data
   - Redis for caching
   - S3 for file storage

---

## Cost Estimation

### Free Tier (Current)
- **Hosting**: Free on Vercel/Netlify
- **Gemini API**: Free tier (60 requests/minute)
- **Total**: $0/month

### Paid Tier (If Scaling)
- **Hosting**: $20-50/month (pro plans)
- **Gemini API**: Pay-as-you-go ($0.00025/1K chars)
- **Database**: $25-100/month (if added)
- **CDN**: $10-30/month (if needed)

---

## Maintenance

### Regular Tasks
- [ ] Update dependencies monthly
- [ ] Review Gemini API usage
- [ ] Monitor error logs
- [ ] Check user feedback
- [ ] Test on new browsers

### Security Updates
- [ ] Rotate API keys quarterly
- [ ] Update npm packages
- [ ] Review security advisories
- [ ] Audit third-party libraries

---

## Rollback Strategy

### Vercel/Netlify
1. Go to Deployments
2. Find previous working version
3. Click "Promote to Production"

### Manual Rollback
```bash
git revert HEAD
git push origin main
```

---

## Support & Documentation

### User Support
- Link to USAGE_GUIDE.md
- FAQ section
- Contact form (if added)

### Developer Documentation
- README.md for setup
- FEATURES.md for capabilities
- API documentation (if backend added)

---

## Legal Considerations

### Privacy Policy
Include information about:
- Data collection (localStorage only)
- API usage (Gemini)
- User rights
- Data retention

### Terms of Service
Define:
- Acceptable use
- Service limitations
- Liability disclaimers
- Account termination

---

## Launch Checklist

- [ ] All features tested
- [ ] API key configured
- [ ] Environment variables set
- [ ] Build succeeds
- [ ] Performance optimized
- [ ] Security headers added
- [ ] Error tracking enabled
- [ ] Documentation complete
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] Analytics setup (optional)
- [ ] Backup strategy in place

---

## Post-Launch

### Week 1
- Monitor error rates
- Check API usage
- Gather user feedback
- Fix critical bugs

### Month 1
- Analyze usage patterns
- Optimize performance
- Add requested features
- Update documentation

### Ongoing
- Regular updates
- Security patches
- Feature enhancements
- Community engagement
