# Deployment Guide

## Prerequisites
- Node.js 18+ installed
- Git installed
- A hosting platform account (Vercel, Heroku, Railway, etc.)

## Local Production Build

### Backend
```bash
cd server
npm install
node index.js
```

### Frontend
```bash
cd client
npm install
npm run build
npm start
```

## Deployment Options

### Option 1: Vercel (Recommended for Frontend)

#### Frontend Deployment
1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy from client directory:
   ```bash
   cd client
   vercel
   ```

3. Set environment variable:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL

#### Backend Deployment
- Vercel doesn't support long-running Node.js servers
- Use Railway, Heroku, or Render for the backend

### Option 2: Railway (Full Stack)

1. Create account at [railway.app](https://railway.app)

2. Deploy Backend:
   ```bash
   cd server
   railway login
   railway init
   railway up
   ```

3. Deploy Frontend:
   ```bash
   cd client
   railway init
   railway up
   ```

4. Set environment variables in Railway dashboard

### Option 3: Heroku

#### Backend
1. Create `Procfile` in server directory:
   ```
   web: node index.js
   ```

2. Deploy:
   ```bash
   cd server
   heroku create terraplate-api
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

#### Frontend
1. Create `Procfile` in client directory:
   ```
   web: npm start
   ```

2. Deploy:
   ```bash
   cd client
   heroku create terraplate-web
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

### Option 4: DigitalOcean/AWS/GCP

#### Using Docker (Recommended)

1. Create `Dockerfile` in server directory:
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   EXPOSE 8080
   CMD ["node", "index.js"]
   ```

2. Create `Dockerfile` in client directory:
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

3. Build and deploy:
   ```bash
   docker build -t terraplate-server ./server
   docker build -t terraplate-client ./client
   ```

#### Using PM2 (Process Manager)

1. Install PM2:
   ```bash
   npm install -g pm2
   ```

2. Create `ecosystem.config.js`:
   ```javascript
   module.exports = {
     apps: [
       {
         name: 'terraplate-server',
         cwd: './server',
         script: 'index.js',
         env: {
           PORT: 8080
         }
       },
       {
         name: 'terraplate-client',
         cwd: './client',
         script: 'npm',
         args: 'start',
         env: {
           PORT: 3000
         }
       }
     ]
   };
   ```

3. Start with PM2:
   ```bash
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

## Environment Variables

### Backend (.env)
```
PORT=8080
LOCATION_NUM=19
NODE_ENV=production
```

### Frontend (.env.production)
```
NEXT_PUBLIC_API_URL=https://your-api-url.com/api
```

## Post-Deployment Checklist

- [ ] Backend is accessible and returns data
- [ ] Frontend can connect to backend
- [ ] CORS is properly configured
- [ ] Environment variables are set
- [ ] HTTPS is enabled
- [ ] Error logging is configured
- [ ] Performance monitoring is set up
- [ ] Backup strategy is in place

## Monitoring

### Recommended Tools
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry, Rollbar
- **Analytics**: Google Analytics, Plausible
- **Performance**: New Relic, DataDog

## Scaling Considerations

### Database
- Move from in-memory to PostgreSQL/MongoDB
- Set up connection pooling
- Implement database backups

### Caching
- Add Redis for caching
- Implement CDN for static assets
- Use service workers for offline support

### Load Balancing
- Use Nginx or cloud load balancers
- Implement horizontal scaling
- Set up auto-scaling rules

## Security

### Production Checklist
- [ ] Use HTTPS everywhere
- [ ] Set secure headers (helmet.js)
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for trusted domains
- [ ] Keep dependencies updated
- [ ] Implement logging and monitoring

## Troubleshooting Deployment

### Common Issues

1. **Build fails**: Check Node.js version compatibility
2. **API not connecting**: Verify CORS and environment variables
3. **Slow performance**: Implement caching and optimize scraping
4. **Memory issues**: Increase server resources or optimize code

### Getting Help
- Check deployment platform logs
- Review error tracking dashboard
- Test locally with production build
- Check network connectivity between services
