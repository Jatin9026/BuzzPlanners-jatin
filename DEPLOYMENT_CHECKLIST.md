# Pre-Deployment Checklist for BuzzPlanners

## Before Deployment

### ✅ Code Preparation
- [ ] All features tested locally
- [ ] Build runs successfully (`npm run build`)
- [ ] No console errors in production build
- [ ] All TypeScript errors resolved
- [ ] All API endpoints working

### ✅ Environment Setup
- [ ] Create `.env.production` file with correct values
- [ ] MongoDB connection string configured
- [ ] Domain/subdomain configured
- [ ] SSL certificate ready (or plan for Let's Encrypt)

### ✅ VPS Prerequisites
- [ ] SSH access to Hostinger VPS configured
- [ ] Node.js v18+ installed on VPS
- [ ] PM2 process manager installed globally
- [ ] Nginx installed (recommended)
- [ ] Domain DNS pointing to VPS IP

### ✅ Database Setup
- [ ] MongoDB Atlas cluster created (recommended)
- [ ] Database connection tested
- [ ] Required collections/indexes created
- [ ] Backup strategy in place

## Deployment Steps

### Option 1: Quick Deployment (Automated)

1. **Configure deployment script:**
   ```bash
   # Edit deploy-to-hostinger.sh
   VPS_USER="your-username"
   VPS_HOST="your-server-ip" 
   VPS_PATH="/home/your-username/public_html"
   ```

2. **Run deployment:**
   ```bash
   chmod +x deploy-to-hostinger.sh
   ./deploy-to-hostinger.sh
   ```

### Option 2: Manual Deployment

1. **Build locally:**
   ```bash
   npm run deploy:build
   ```

2. **Upload to VPS:**
   ```bash
   scp -r .next package.json package-lock.json next.config.ts public/ src/ pages/ types/ ecosystem.config.js user@your-vps:~/buzzplanners/
   ```

3. **Install & Start on VPS:**
   ```bash
   ssh user@your-vps
   cd ~/buzzplanners
   npm ci --production
   npm run pm2:start
   ```

## Post-Deployment Verification

### ✅ Application Status
- [ ] App accessible via domain/IP
- [ ] PM2 shows app as running (`pm2 status`)
- [ ] No errors in PM2 logs (`pm2 logs buzzplanners`)
- [ ] Database connections working
- [ ] All pages loading correctly

### ✅ Performance & Security
- [ ] SSL certificate active
- [ ] Nginx reverse proxy configured (if applicable)
- [ ] Static files serving correctly
- [ ] Page load times acceptable
- [ ] Mobile responsiveness working

### ✅ Monitoring Setup
- [ ] PM2 auto-restart configured
- [ ] Log rotation configured
- [ ] Backup schedule established
- [ ] Monitoring alerts set up (optional)

## Common Commands

```bash
# Check application status
pm2 status

# View real-time logs
pm2 logs buzzplanners --lines 50

# Restart application
npm run pm2:restart

# Monitor resources
pm2 monit

# Check Nginx status
sudo systemctl status nginx

# Test Nginx configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

## Rollback Plan

If deployment fails:

1. **Stop current deployment:**
   ```bash
   pm2 stop buzzplanners
   ```

2. **Restore previous version:**
   ```bash
   # If you have a backup directory
   cp -r ~/buzzplanners-backup/* ~/buzzplanners/
   pm2 start buzzplanners
   ```

3. **Check logs for issues:**
   ```bash
   pm2 logs buzzplanners
   ```

## Troubleshooting

### App won't start
- Check environment variables in `.env.production`
- Verify MongoDB connection string
- Check PM2 logs for specific errors

### Domain not accessible
- Verify DNS settings
- Check Nginx configuration
- Ensure firewall allows HTTP/HTTPS traffic

### Database connection issues
- Test connection string locally first
- Check MongoDB Atlas IP whitelist
- Verify network connectivity from VPS

## Maintenance

### Regular Updates
```bash
# Pull latest code
git pull origin main

# Rebuild and restart
npm run build
npm run pm2:restart
```

### Log Management
```bash
# Clear PM2 logs
pm2 flush

# Rotate logs
pm2 install pm2-logrotate
```

---

**Ready to deploy?** Make sure all checkboxes are complete before proceeding!
