# Hostinger VPS Deployment Guide for BuzzPlanners

## Prerequisites

Before deploying, ensure you have:
- Access to your Hostinger VPS
- SSH access configured
- Node.js (v18 or higher) installed on your VPS
- Domain/subdomain pointing to your VPS IP

## Environment Variables

Create a `.env.production` file with the following variables:

```bash
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/buzzplanners
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
NEXT_PUBLIC_SKY_API_KEY=your-sky-api-key-here
```

## Deployment Methods

### Method 1: Automated Deployment (Recommended)

1. **Configure the deployment script:**
   ```bash
   # Edit deploy-to-hostinger.sh with your VPS details
   VPS_USER="your-username"
   VPS_HOST="your-server-ip"
   VPS_PATH="/home/your-username/public_html"
   ```

2. **Make the script executable:**
   ```bash
   chmod +x deploy-to-hostinger.sh
   ```

3. **Run the deployment:**
   ```bash
   ./deploy-to-hostinger.sh
   ```

### Method 2: Manual Deployment

1. **Build the application locally:**
   ```bash
   npm run build
   ```

2. **Connect to your VPS:**
   ```bash
   ssh your-username@your-server-ip
   ```

3. **Create application directory:**
   ```bash
   mkdir -p ~/public_html/buzzplanners
   cd ~/public_html/buzzplanners
   ```

4. **Upload your files (from local machine):**
   ```bash
   # Upload built application
   scp -r .next package.json package-lock.json next.config.ts public/ src/ pages/ types/ your-username@your-server-ip:~/public_html/buzzplanners/
   ```

5. **Install dependencies on VPS:**
   ```bash
   npm ci --production
   ```

6. **Install and configure PM2:**
   ```bash
   npm install -g pm2
   
   # Create PM2 ecosystem file
   cat > ecosystem.config.js << 'EOF'
   module.exports = {
     apps: [{
       name: 'buzzplanners',
       script: 'npm',
       args: 'start',
       cwd: '/home/your-username/public_html/buzzplanners',
       instances: 1,
       autorestart: true,
       watch: false,
       max_memory_restart: '1G',
       env: {
         NODE_ENV: 'production',
         PORT: 3000
       }
     }]
   };
   EOF
   
   # Start the application
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

## Nginx Configuration (Recommended)

Create an Nginx configuration to serve your app:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Serve static files directly
    location /_next/static/ {
        alias /home/your-username/public_html/buzzplanners/.next/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /images/ {
        alias /home/your-username/public_html/buzzplanners/public/images/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## SSL Certificate Setup

Use Let's Encrypt for free SSL:

```bash
# Install certbot
sudo apt update
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## Database Setup

If you're using MongoDB:

1. **Option 1: MongoDB Atlas (Recommended)**
   - Use MongoDB Atlas cloud service
   - Update `MONGODB_URI` in your environment variables

2. **Option 2: Local MongoDB**
   ```bash
   # Install MongoDB on your VPS
   sudo apt update
   sudo apt install mongodb
   sudo systemctl start mongodb
   sudo systemctl enable mongodb
   ```

## Monitoring and Maintenance

### PM2 Commands
```bash
# Check app status
pm2 status

# View logs
pm2 logs buzzplanners

# Restart app
pm2 restart buzzplanners

# Stop app
pm2 stop buzzplanners

# Monitor resources
pm2 monit
```

### Application Updates
```bash
# Pull latest changes
git pull origin main

# Rebuild
npm run build

# Restart with PM2
pm2 restart buzzplanners
```

## Troubleshooting

### Common Issues:

1. **Port already in use**
   ```bash
   sudo lsof -i :3000
   sudo kill -9 <PID>
   ```

2. **Permission issues**
   ```bash
   chmod -R 755 ~/public_html/buzzplanners
   chown -R your-username:your-username ~/public_html/buzzplanners
   ```

3. **Environment variables not loading**
   - Ensure `.env.production` is in the project root
   - Check PM2 ecosystem configuration

4. **MongoDB connection issues**
   - Verify connection string
   - Check firewall settings
   - Ensure MongoDB service is running

## File Structure on VPS

```
~/public_html/buzzplanners/
├── .next/                 # Built application
├── public/               # Static assets
├── src/                  # Source code
├── pages/               # Pages (if using pages router)
├── types/               # TypeScript types
├── package.json
├── package-lock.json
├── next.config.ts
├── .env.production      # Environment variables
└── ecosystem.config.js  # PM2 configuration
```

## Performance Optimization

1. **Enable Gzip compression in Nginx**
2. **Set up CDN for static assets**
3. **Configure proper caching headers**
4. **Monitor with PM2 and set up log rotation**

## Security Considerations

1. **Keep dependencies updated**
2. **Use environment variables for sensitive data**
3. **Configure firewall properly**
4. **Regular security updates**
5. **Use strong passwords and SSH keys**

---

**Support**: If you encounter issues during deployment, check the PM2 logs and ensure all environment variables are properly configured.
