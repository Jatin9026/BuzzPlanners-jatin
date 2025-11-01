#!/bin/bash

# BuzzPlanners Deployment Script for Hostinger VPS
# This script automates the deployment process

set -e

echo "🚀 Starting BuzzPlanners deployment to Hostinger VPS..."

# Configuration - Your actual VPS values
VPS_USER="root"                           # Default for Hostinger VPS
VPS_HOST="93.127.172.153"                # Your VPS IP address
VPS_PATH="/root/apps"                    # Apps directory on your VPS
APP_NAME="buzzplanners"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Step 1: Building the application...${NC}"
npm run build

echo -e "${YELLOW}Step 2: Creating deployment package...${NC}"
# Create a temporary directory for deployment files
mkdir -p deploy-temp
cp -r .next deploy-temp/
cp -r public deploy-temp/
cp package.json deploy-temp/
cp package-lock.json deploy-temp/
cp next.config.ts deploy-temp/
cp -r src deploy-temp/ 2>/dev/null || true
cp -r pages deploy-temp/ 2>/dev/null || true
cp -r types deploy-temp/ 2>/dev/null || true

# Create production environment file
cat > deploy-temp/.env.production << EOF
NODE_ENV=production
MONGODB_URI="mongodb+srv://buzz-planners:buzzplanners@buzzplanners.htdbuw9.mongodb.net/?retryWrites=true&w=majority&appName=BuzzPlanners"
NEXT_PUBLIC_SITE_URL=http://93.127.172.153:3000
NEXT_PUBLIC_BASE_URL=http://93.127.172.153:3000
NEXT_PUBLIC_SKY_API_KEY=your-sky-api-key-if-needed
EOF

echo -e "${YELLOW}Step 3: Uploading files to VPS...${NC}"
# Upload files to VPS (you'll need to set up SSH key authentication)
rsync -avz --delete deploy-temp/ $VPS_USER@$VPS_HOST:$VPS_PATH/$APP_NAME/

echo -e "${YELLOW}Step 4: Installing dependencies on VPS...${NC}"
ssh $VPS_USER@$VPS_HOST << EOF
cd $VPS_PATH/$APP_NAME
npm ci --production
EOF

echo -e "${YELLOW}Step 5: Setting up PM2 process manager...${NC}"
ssh $VPS_USER@$VPS_HOST << EOF
cd $VPS_PATH/$APP_NAME

# Install PM2 globally if not already installed
npm install -g pm2

# Create PM2 ecosystem file
cat > ecosystem.config.js << 'EOL'
module.exports = {
  apps: [{
    name: '$APP_NAME',
    script: 'npm',
    args: 'start',
    cwd: '$VPS_PATH/$APP_NAME',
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
EOL

# Start or restart the application
pm2 startOrRestart ecosystem.config.js
pm2 save
pm2 startup
EOF

echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo -e "${GREEN}Your app should be running on your VPS at port 3000${NC}"
echo -e "${YELLOW}Don't forget to:${NC}"
echo -e "1. Configure your domain/subdomain to point to your VPS"
echo -e "2. Set up nginx as a reverse proxy (optional but recommended)"
echo -e "3. Set up SSL certificate"
echo -e "4. Update your environment variables in .env.production"

# Cleanup
rm -rf deploy-temp

echo -e "${GREEN}🎉 Deployment script completed!${NC}"
