#!/bin/bash

# BuzzPlanners Windows-Compatible Deployment Script for Hostinger VPS
# This script works with password authentication

set -e

echo "🚀 Starting BuzzPlanners deployment to Hostinger VPS..."

# Configuration - Your actual VPS values
VPS_USER="root"
VPS_HOST="93.127.172.153"
VPS_PATH="/home/xuxa.in/public_html"
APP_NAME=""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Step 1: Building the application...${NC}"
npm run build

echo -e "${YELLOW}Step 2: Creating deployment package...${NC}"
# Create a temporary directory for deployment files
rm -rf deploy-temp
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
NEXT_PUBLIC_SITE_URL=https://xuxa.in
NEXT_PUBLIC_BASE_URL=https://xuxa.in
NEXT_PUBLIC_SKY_API_KEY=your-sky-api-key-if-needed
EOF

echo -e "${YELLOW}Step 3: Creating deployment archive...${NC}"
cd deploy-temp
tar -czf ../buzzplanners-deploy.tar.gz .
cd ..

echo -e "${YELLOW}Step 4: Uploading files to VPS...${NC}"
echo "You will be prompted for the VPS password: Buzz@11121314"
scp buzzplanners-deploy.tar.gz $VPS_USER@$VPS_HOST:/tmp/

echo -e "${YELLOW}Step 5: Setting up application on VPS...${NC}"
echo "Connecting to VPS to extract and setup application..."
ssh $VPS_USER@$VPS_HOST << 'EOF'
# Create apps directory
mkdir -p /home/xuxa.in/public_html

# Extract deployment files
cd /home/xuxa.in/public_html
tar -xzf /tmp/buzzplanners-deploy.tar.gz

# Clean up temp file
rm /tmp/buzzplanners-deploy.tar.gz

# Install Node.js if not present
if ! command -v node &> /dev/null; then
    echo "Installing Node.js..."
    dnf install -y curl
    curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -
    dnf install -y nodejs
fi

# Install dependencies
echo "Installing dependencies..."
npm ci --production

# Install PM2 globally if not already installed
if ! command -v pm2 &> /dev/null; then
    echo "Installing PM2..."
    npm install -g pm2
fi

# Create PM2 ecosystem file
cat > ecosystem.config.js << 'EOL'
module.exports = {
  apps: [{
    name: 'buzzplanners',
    script: 'npm',
    args: 'start',
    cwd: '/home/xuxa.in/public_html',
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

# Stop existing app if running
pm2 stop buzzplanners 2>/dev/null || true
pm2 delete buzzplanners 2>/dev/null || true

# Start the application
pm2 start ecosystem.config.js
pm2 save
pm2 startup

echo "Application deployed successfully!"
pm2 status
EOF

echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo -e "${GREEN}Your app should be running on your VPS at:${NC}"
echo -e "${GREEN}http://93.127.172.153:3000${NC}"
echo -e "${GREEN}http://srv1070271.hstgr.cloud:3000${NC}"

# Cleanup
rm -f buzzplanners-deploy.tar.gz
rm -rf deploy-temp

echo -e "${GREEN}🎉 Deployment script completed!${NC}"
