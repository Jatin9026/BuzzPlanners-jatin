#!/bin/bash

# Test script to verify VPS connection and paths
# Update these with your actual values from Hostinger panel

VPS_USER="root"                    # Replace with your username
VPS_HOST="your-server-ip"          # Replace with your server IP
VPS_PATH="/root"                   # Replace with your preferred path

echo "Testing VPS connection..."

# Test SSH connection
echo "Connecting to $VPS_USER@$VPS_HOST..."
ssh -o ConnectTimeout=10 $VPS_USER@$VPS_HOST << 'EOF'
echo "✅ SSH connection successful!"
echo "Current user: $(whoami)"
echo "Current directory: $(pwd)"
echo "Home directory: $HOME"
echo ""
echo "Available directories:"
ls -la
echo ""
echo "System info:"
uname -a
echo ""
echo "Node.js version (if installed):"
node --version 2>/dev/null || echo "Node.js not installed"
echo ""
echo "NPM version (if installed):"
npm --version 2>/dev/null || echo "NPM not installed"
EOF

echo ""
echo "If you see system info above, your connection works!"
echo "Update the deploy-to-hostinger.sh file with:"
echo "VPS_USER=\"$VPS_USER\""
echo "VPS_HOST=\"$VPS_HOST\""
echo "VPS_PATH=\"$VPS_PATH\""
