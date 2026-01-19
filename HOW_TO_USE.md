# How to Use CampusHire AI - OTP Verification Guide

## Quick Start Guide

### Step 1: Open the Application
1. Open your web browser
2. Go to: **http://localhost:3000**

### Step 2: Sign Up
1. You'll see the sign-up form
2. Enter your **Full Name**
3. Enter your **Email Address** (any email works for testing)
4. Click the **"Send OTP"** button

### Step 3: Get Your OTP Code

**Important:** After clicking "Send OTP", you need to check the **backend terminal window** (not the browser).

#### Where to Find the Backend Terminal:
- Look for the terminal/command prompt window where you started the backend server
- It's the window that shows output like:
  ```
  INFO:     Uvicorn running on http://0.0.0.0:8000
  INFO:     Started reloader process
  ```

#### What You'll See:
After clicking "Send OTP", the backend terminal will display:
```
============================================================
DEVELOPMENT MODE - OTP for your-email@example.com
OTP Code: 123456
============================================================
```

**Copy the 6-digit number** (e.g., `123456`)

### Step 4: Verify OTP
1. Go back to your browser
2. You should now see the OTP verification screen
3. Enter the **6-digit OTP code** you copied from the terminal
4. Click **"Verify OTP"**

### Step 5: Complete Your Profile
1. After verification, you'll be redirected to the dashboard
2. Complete your profile:
   - LinkedIn ID (optional)
   - GitHub ID (optional)
   - College Name (optional)
3. Click **"Save Changes"**

## Troubleshooting

### Can't Find the Backend Terminal?
- Look for a terminal/command prompt window
- It might be minimized or behind other windows
- Check your taskbar for Python or terminal windows

### OTP Not Showing?
- Make sure the backend server is running
- Check for any error messages in the backend terminal
- Try clicking "Send OTP" again

### OTP Expired?
- OTPs expire after 10 minutes
- Click "Resend OTP" to get a new code

## Visual Guide

```
┌─────────────────────────────────────────┐
│  Browser (http://localhost:3000)       │
│                                         │
│  [Sign Up Form]                        │
│  Name: [Your Name]                     │
│  Email: [your@email.com]               │
│  [Send OTP] ← Click here               │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│  Backend Terminal                      │
│                                         │
│  ====================================== │
│  DEVELOPMENT MODE - OTP for ...        │
│  OTP Code: 123456 ← Copy this!        │
│  ====================================== │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│  Browser (OTP Verification Screen)     │
│                                         │
│  Enter OTP: [123456] ← Paste here     │
│  [Verify OTP]                          │
└─────────────────────────────────────────┘
```

## Next Steps After Sign Up

1. **Explore Dashboard** - See company cards with interview experiences
2. **Share Experience** - Click "Share Experience" to add your own
3. **Complete Profile** - Fill in your profile for better features
4. **Use Chatbot** - Click the chatbot icon for interview tips

## Need Help?

- Check backend terminal for any error messages
- Make sure both servers are running:
  - Frontend: http://localhost:3000
  - Backend: http://localhost:8000/health
- API Documentation: http://localhost:8000/docs
