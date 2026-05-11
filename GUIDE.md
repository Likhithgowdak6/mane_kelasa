# 📱 MANE-KELSA — Complete Beginner Guide
### Written simply for anyone who is new to coding or computers!

---

## 🤔 WHAT IS THIS PROJECT?

**Mane-Kelsa** (ಮನೆ-ಕೆಲ್ಸ) means "House Work" in Kannada.

It is a **digital notice board** for domestic workers (maids, gardeners, cooks, etc.)
in small towns. Instead of searching house-to-house for workers,
residents can open this app and see **who is available TODAY** near them.

### The Problem it Solves:
- Workers lose income when their regular employer is away
- Residents can't find workers quickly
- There is no "local job board" in small towns

### The Solution:
- Workers register their name, skill, area, and daily rate
- Every morning, workers toggle **"I am available today"**
- Residents see the live list and call directly with one tap

---

## 🗂️ PROJECT STRUCTURE (What each file does)

```
Desktop/
└── mane-kelsa/                     ← Main project folder
    │
    ├── START_SERVER.bat            ← ⭐ DOUBLE-CLICK THIS TO START THE APP
    │
    ├── backend/                    ← Python server (the "brain")
    │   ├── main.py                 ← Starts the server, handles WebSocket
    │   ├── database.py             ← Sets up the SQLite database
    │   ├── models.py               ← Defines data types (Worker, PIN, etc.)
    │   ├── mane_kelsa.db           ← The actual database file (auto-created)
    │   ├── requirements.txt        ← List of Python packages needed
    │   └── routes/
    │       ├── workers.py          ← APIs: register, login, toggle availability
    │       └── ratings.py          ← API: thumbs up rating
    │
    └── frontend/                   ← Website (what users see)
        ├── index.html              ← HOME PAGE — Shows worker list
        ├── worker-register.html    ← REGISTER PAGE — New worker signup
        ├── worker-dashboard.html   ← DASHBOARD — Worker's availability toggle
        ├── style.css               ← All the colors, fonts, design
        ├── app.js                  ← Language toggle + shared functions
        └── manifest.json           ← Makes it installable on phone
```

---

## 🖥️ HOW THE APP WORKS (Tech Explanation, Simply)

Think of it like a restaurant:

| Restaurant | Mane-Kelsa |
|---|---|
| The kitchen (where food is made) | **Backend** (Python / FastAPI) |
| The menu / tables (what customer sees) | **Frontend** (HTML / CSS / JS) |
| The waiter (carries orders back and forth) | **API** (http://localhost:8000/api/...) |
| The recipe book | **Database** (mane_kelsa.db) |
| Live order updates on a screen | **WebSocket** (real-time availability) |

### 📡 What is WebSocket?
Normal websites: You ask → Server replies → Done.
WebSocket: Server can push updates to ALL open browsers **automatically**.

So when a worker toggles availability on their phone,
**every resident's phone updates instantly** without refreshing!

### 🗄️ What is SQLite?
It is a database saved as a single file (`mane_kelsa.db`).
No separate software needed. All worker data is stored here.
**Never delete this file** — it contains all your registered workers.

---

## 🚀 HOW TO START THE APP (Every Day)

### Easiest Way — Double Click
```
1. Go to your Desktop
2. Open the "mane-kelsa" folder
3. Double-click "START_SERVER.bat"
4. A black window opens — LEAVE IT OPEN (don't close it)
5. Open Chrome on your computer
6. Type:  http://localhost:8000  → Press Enter
7. App is open! 🎉
```

### Using Command Prompt (if .bat file doesn't work)
```
Step 1: Press  Win + R  on your keyboard
Step 2: Type   cmd   and press Enter
Step 3: A black window opens. Type this exactly:

        cd "C:\Users\LIKHITH GOWDA K\Desktop\mane-kelsa\backend"

Step 4: Press Enter. Then type:

        python main.py

Step 5: Press Enter. You'll see:
        [PC]    Computer browser : http://localhost:8000
        [Phone] Mobile (same WiFi): http://192.168.X.X:8000

Step 6: Open Chrome → http://localhost:8000
```

> ⚠️ **IMPORTANT**: The black window must stay open while using the app.
> If you close it, the app stops working.

---

## 📱 HOW TO OPEN ON YOUR PHONE

### Step 1 — Find Your Computer's IP Address
When the server starts, it shows something like:
```
[Phone] Mobile (same WiFi): http://192.168.1.5:8000
```
Write down that number (192.168.1.5 or whatever it shows).

### Step 2 — Connect Phone to Same WiFi
Your phone and computer MUST be on the **same WiFi network**.
(Both connected to your home/office WiFi router)

### Step 3 — Open in Chrome on Phone
```
1. Open Chrome on your Android phone
2. Tap the address bar at the top
3. Type:  http://192.168.1.5:8000   (use YOUR number from Step 1)
4. Press Go
5. App opens on phone! 📱
```

### Step 4 — Install as App on Home Screen
```
1. In Chrome on phone, tap the 3 dots menu (⋮) at top right
2. Tap "Add to Home screen"
3. Tap "Add"
4. App icon appears on your home screen!
5. Tap it anytime — opens fullscreen like a real app ✅
```

---

## 🔄 WHAT TO DO WHEN YOU CHANGE WIFI

This is important! Your IP address **changes** when you switch WiFi.

### Every time you change WiFi, do this:

**Step 1:** Stop the server (close the black window or press Ctrl+C)

**Step 2:** Start the server again (double-click START_SERVER.bat)

**Step 3:** Look at the new IP address shown:
```
[Phone] Mobile (same WiFi): http://192.168.X.X:8000  ← NEW NUMBER
```

**Step 4:** On your phone, type the NEW IP address in Chrome

**Step 5:** Reinstall/update the PWA shortcut on home screen if needed

> 💡 **Why does the IP change?**
> Your WiFi router assigns a different number each time.
> It's like your house address changes when you move to a new street.
> The phone app shortcut remembers the OLD address, so you must update it.

### Quick way to find new IP (if you missed it):
Open Command Prompt and type:
```
ipconfig
```
Look for "IPv4 Address" under your WiFi adapter. That's your IP.

---

## 👥 HOW TO USE THE APP (User Guide)

### For Residents (Finding a Worker)
```
1. Open http://localhost:8000 (or phone IP)
2. See all workers listed, available ones shown first
3. Use filter buttons to pick skill:
   🧹 Cleaning | 🌱 Gardening | 🍳 Cooking | 🛡️ Security | 🔧 Plumbing
4. Click "📞 Call Now" to call the worker directly
5. Click "👍" after good service to give a thumbs up
6. Use 🌐 English/ಕನ್ನಡ button to switch language
```

### For Workers (First Time — Register)
```
1. Open the app on phone → Tap "Register" (➕ ನೋಂದಣಿ)
2. Fill in:
   - Full name
   - Mobile number (10 digits)
   - Skill type (cleaning/gardening/etc.)
   - Area/street name
   - Daily rate in ₹
   - Choose a 4-digit PIN (like 1234 — REMEMBER THIS!)
3. Tap "Register Now"
4. Done! Your profile is created.
```

> ⚠️ **PIN is very important!** Without it you cannot toggle availability.
> Write it down somewhere safe.

### For Workers (Every Day — Toggle Availability)
```
1. Open the app → Tap "My Account" (👤 ನನ್ನ ಖಾತೆ)
2. Enter your mobile number
3. Enter your 4-digit PIN
4. Tap Login
5. See the big toggle switch
6. Turn ON  → "I am available today" ✅
   Turn OFF → "Not available today" ❌
7. All residents see your status change INSTANTLY
```

---

## 🔧 TROUBLESHOOTING (When Things Go Wrong)

### ❌ "python is not recognized"
**Meaning:** Python is not installed or not set up properly.
**Fix:**
```
1. Go to https://python.org/downloads
2. Download Python 3.11 or newer
3. During install, CHECK THE BOX that says "Add Python to PATH"
4. Click Install
5. Restart your computer
6. Try again
```

### ❌ App not opening on phone
**Checklist:**
```
☐ Is the server running? (black window must be open)
☐ Is your phone on the SAME WiFi as your computer?
☐ Did you use the correct IP address?
☐ Try turning WiFi off and on again on your phone
☐ Try a different browser (Firefox, Samsung Browser)
```

### ❌ "Port 8000 already in use"
**Meaning:** Another app is using port 8000.
**Fix:** Open `backend/main.py`, find this line at the bottom:
```python
uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
```
Change `port=8000` to `port=8001`. Then open `http://localhost:8001`.

### ❌ Worker data is gone after restart
**Meaning:** The database file was deleted or moved.
**Fix:** Check if `backend/mane_kelsa.db` exists. If missing, data is lost.
**Prevention:** Never delete the `mane_kelsa.db` file. Back it up regularly.

### ❌ Language toggle not working
**Fix:** Hard-refresh the browser: Press `Ctrl + Shift + R`

### ❌ Real-time update not working (availability doesn't update live)
**Fix:**
```
1. Refresh the resident's page (press F5)
2. Check if the server is still running
3. Restart the server
```

---

## 💾 BACKING UP YOUR DATA

Your worker data is stored in ONE file:
```
C:\Users\LIKHITH GOWDA K\Desktop\mane-kelsa\backend\mane_kelsa.db
```

**To back up:** Copy this file to Google Drive, USB, or anywhere safe.
**To restore:** Put the file back in the same location.

---

## 🌍 SHARING WITH EVERYONE (Advanced — ngrok)

If you want people OUTSIDE your WiFi to use the app:

```
Step 1: Download ngrok from https://ngrok.com/download (free)

Step 2: Install it (just extract the .zip file)

Step 3: Open a SECOND black Command Prompt window

Step 4: Type:   ngrok http 8000

Step 5: You'll see a URL like:
        https://abc123.ngrok-free.app

Step 6: Share that URL with anyone in the world!
        They can open it on their phone from anywhere.
```

> ⚠️ The free ngrok URL changes every time you restart.
> For a permanent link, you need a server (hosting).

---

## 📋 DAILY CHECKLIST

Every morning when you want to use the app:

```
☐ Double-click START_SERVER.bat on Desktop
☐ Wait for the black window to show the IP address
☐ Open Chrome → http://localhost:8000
☐ App is ready!

For workers:
☐ Open app on phone
☐ Go to "My Account"
☐ Login with phone + PIN
☐ Toggle availability to ON ✅
```

Every evening when done:
```
☐ Close the black server window (or press Ctrl+C inside it)
```

---

## 🔑 QUICK REFERENCE

| Task | Where |
|---|---|
| Open app on computer | http://localhost:8000 |
| Open app on phone | http://[YOUR-IP]:8000 |
| Register new worker | Click ➕ Register in navbar |
| Worker login | Click 👤 My Account |
| Find your IP address | Look at server window OR type `ipconfig` in cmd |
| Database file location | backend/mane_kelsa.db |
| Start server | Double-click START_SERVER.bat |
| Stop server | Close black window or press Ctrl+C |
| Switch language | Click 🌐 button in top-right of navbar |

---

## 🛠️ TECHNOLOGY USED (For School/College Project)

| Technology | What it does | Category |
|---|---|---|
| **Python** | Programming language for backend | Language |
| **FastAPI** | Web framework — handles API requests | Backend |
| **SQLite** | Database — stores worker information | Database |
| **WebSocket** | Real-time live updates | Backend |
| **HTML** | Structure of web pages | Frontend |
| **CSS** | Colors, fonts, design, animations | Frontend |
| **JavaScript** | Logic, language toggle, API calls | Frontend |
| **PWA** | Makes website installable as phone app | Frontend |
| **Uvicorn** | Runs the FastAPI server | Server |

---

*Guide written for Mane-Kelsa v1.0 — Built with Python + FastAPI + PWA*
*Project: Hyper-Local Work Directory for Domestic Workers*
*Target: Tier-3 towns in Karnataka, India*
