# 🚀 Hostinger Web Terminal Deployment Guide

## Step 1: Access Hostinger Web Terminal

1. **Log into your Hostinger account**
2. **Go to VPS section** and click on your VPS (srv1070271.hstgr.cloud)
3. **Click "Manage"** button
4. **Look for "Web Terminal", "Console", or "Terminal"** button and click it
5. **You should see a black terminal window** in your browser

## Step 2: Prepare Your VPS Environment

Once you're in the web terminal, copy and paste these commands one by one:

### Update System and Install Node.js
```bash
# Update system
dnf update -y

# Install Node.js 18
curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -
dnf install -y nodejs

# Install PM2 globally
npm install -g pm2

# Verify installations
node --version
npm --version
pm2 --version
```

### Create Directory Structure
```bash
# Create apps directory
mkdir -p /root/apps
cd /root/apps

# Check current location
pwd
```

## Step 3: Upload Your Application Files

You have two options to get your files to the VPS:

### Option A: Direct File Transfer (Recommended)
Since we can't easily upload the tar.gz file through web terminal, let's recreate the files directly:

```bash
# Create the application directory
mkdir -p /root/apps/buzzplanners
cd /root/apps/buzzplanners

# Download your repository (if it's on GitHub)
# Replace with your actual repository URL if available
# git clone https://github.com/yourusername/buzzplanners.git .

# OR create files manually (we'll guide you through this)
```

### Option B: Manual File Creation
If you don't have Git access, I'll help you create the necessary files directly on the VPS.

## Step 4: Create Essential Files on VPS

Copy and paste these commands in the web terminal:

### Create package.json
```bash
cat > package.json << 'EOL'
{
  "name": "buzz-planners",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "export": "next build",
    "start": "next start",
    "lint": "next lint",
    "deploy:build": "next build",
    "deploy:start": "NODE_ENV=production npm start",
    "pm2:start": "pm2 start ecosystem.config.js",
    "pm2:stop": "pm2 stop buzzplanners",
    "pm2:restart": "pm2 restart buzzplanners",
    "pm2:logs": "pm2 logs buzzplanners"
  },
  "dependencies": {
    "@emotion/react": "^11.14.0",
    "@emotion/styled": "^11.14.1",
    "@mui/icons-material": "^7.3.2",
    "@mui/material": "^7.3.4",
    "@mui/system": "^7.3.3",
    "@types/react-datepicker": "^6.2.0",
    "axios": "^1.10.0",
    "bootstrap": "^5.3.7",
    "bootstrap-icons": "^1.13.1",
    "lucide-react": "^0.525.0",
    "mongodb": "^6.19.0",
    "mongoose": "^8.18.1",
    "next": "15.3.5",
    "node-fetch": "^3.3.2",
    "rc-slider": "^11.1.8",
    "react": "^19.0.0",
    "react-bootstrap": "^2.10.10",
    "react-calendar": "^6.0.0",
    "react-date-picker": "^11.0.0",
    "react-datepicker": "^8.7.0",
    "react-day-picker": "^9.8.1",
    "react-dom": "^19.0.0",
    "react-icons": "^5.5.0",
    "react-select": "^5.10.2"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@types/bootstrap": "^5.2.10",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "15.3.5",
    "typescript": "^5"
  }
}
EOL
```

### Create next.config.ts
```bash
cat > next.config.ts << 'EOL'
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: 'export', // Temporarily disabled for development
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
EOL
```

### Create .env.production
```bash
cat > .env.production << 'EOL'
NODE_ENV=production
MONGODB_URI="mongodb+srv://buzz-planners:buzzplanners@buzzplanners.htdbuw9.mongodb.net/?retryWrites=true&w=majority&appName=BuzzPlanners"
NEXT_PUBLIC_SITE_URL=http://93.127.172.153:3000
NEXT_PUBLIC_BASE_URL=http://93.127.172.153:3000
NEXT_PUBLIC_SKY_API_KEY=your-sky-api-key-if-needed
EOL
```

### Create PM2 ecosystem file
```bash
cat > ecosystem.config.js << 'EOL'
module.exports = {
  apps: [{
    name: 'buzzplanners',
    script: 'npm',
    args: 'start',
    cwd: '/root/apps/buzzplanners',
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
```

## Step 5: Upload Source Code

Since we need to get your source code to the VPS, you have a few options:

### Option A: Use Git (If your code is on GitHub)
```bash
# If you have a GitHub repository
git clone https://github.com/yourusername/BuzzPlanners.git temp-repo
cp -r temp-repo/* .
rm -rf temp-repo
```

### Option B: File Manager Upload
1. Look for "File Manager" in your Hostinger VPS panel
2. Navigate to `/root/apps/buzzplanners/`
3. Upload your built files (from the deploy-temp folder on your local machine)

### Option C: Manual Transfer Script
We'll create a transfer script that helps you upload files piece by piece.

## Step 6: Install Dependencies and Start Application

```bash
# Make sure you're in the right directory
cd /root/apps/buzzplanners

# Install dependencies
npm install

# Build the application (if source code is available)
npm run build

# Start with PM2
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup

# Check if app is running
pm2 status
pm2 logs buzzplanners
```

## Step 7: Verify Deployment

1. **Check if the app is running:**
   ```bash
   pm2 status
   curl http://localhost:3000
   ```

2. **Open in browser:** `http://93.127.172.153:3000`

## Step 8: Setup Firewall (if needed)

```bash
# Allow port 3000 through firewall
firewall-cmd --permanent --add-port=3000/tcp
firewall-cmd --reload
```

## Troubleshooting Commands

```bash
# Check PM2 logs
pm2 logs buzzplanners

# Restart application
pm2 restart buzzplanners

# Stop application
pm2 stop buzzplanners

# Check system resources
htop
df -h
free -h

# Check if port 3000 is listening
netstat -tlnp | grep 3000
```

---

## 🎯 Next Steps After This Guide

1. **Start with Step 1** - Access Web Terminal
2. **Follow Step 2** - Install Node.js and PM2  
3. **Choose your file upload method** in Step 5
4. **Deploy and test** in Steps 6-7

Let me know which step you're on and if you need help with any specific part!
