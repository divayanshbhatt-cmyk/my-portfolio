# Installing Node.js - Required to Run the Portfolio

## 🚀 Quick Installation Guide

### Step 1: Download Node.js
1. Go to **https://nodejs.org/**
2. Download the **LTS (Long Term Support)** version
3. Choose the Windows Installer (.msi) for your system (64-bit recommended)

### Step 2: Install Node.js
1. Run the downloaded installer
2. **IMPORTANT**: Make sure to check the box that says **"Add to PATH"** during installation
3. Follow the installation wizard (default settings are fine)
4. Click "Install" and wait for completion

### Step 3: Verify Installation
1. **Close and reopen** your terminal/command prompt/PowerShell
2. Run these commands to verify:
   ```powershell
   node --version
   npm --version
   ```
3. You should see version numbers (e.g., `v20.10.0` and `10.2.3`)

### Step 4: Run the Portfolio
Once Node.js is installed, you can run the portfolio in two ways:

#### Option A: Use the startup script
- **Windows**: Double-click `start.bat`
- **PowerShell**: Run `.\start.ps1`

#### Option B: Manual commands
```powershell
# Navigate to project folder
cd "D:\DIVYANSH BHATT"

# Install dependencies (first time only)
npm install

# Start the server
npm start
```

### Step 5: Open in Browser
Once the server starts, open:
```
http://localhost:3000
```

## ❓ Troubleshooting

### "npm is not recognized"
- **Solution**: Restart your terminal/IDE after installing Node.js
- If still not working, restart your computer
- Verify Node.js is in PATH: Check `C:\Program Files\nodejs\` exists

### Port 3000 already in use
- **Solution**: Change the PORT in `server.js` or set it in environment variables
- Or stop the other application using port 3000

### Installation fails
- Make sure you have administrator privileges
- Check your internet connection
- Try downloading the installer again

## 📞 Need Help?
- Node.js Documentation: https://nodejs.org/docs
- npm Documentation: https://docs.npmjs.com/

---

**After installing Node.js, come back and run the portfolio!** 🎉

