# 🔧 Fixing 401 Unauthorized Error

## Problem
You're getting a 401 error because the Firebase UID in your `.env` file doesn't exist as a user in your database.

## Solution

### Step 1: Login to Your Dashboard First

1. **Make sure backend is running**:
   ```powershell
   cd z:\Final\backend
   npm run dev
   ```
   ✅ Backend should show: "Server is running on port 8000" and "MongoDB connected"

2. **Start the frontend**:
   ```powershell
   cd z:\Final\frontend
   npm run dev
   ```

3. **Open the dashboard**: `http://localhost:5173`

4. **Login with Google**:
   - This will create a user in your database
   - The user's Firebase UID will be stored

### Step 2: Get Your Real Firebase UID

#### Method A: From Browser Console
1. After logging into the dashboard, open DevTools (F12)
2. Go to **Console** tab
3. Type this and press Enter:
   ```javascript
   firebase.auth().currentUser.uid
   ```
   OR
   ```javascript
   localStorage.getItem('firebase:authUser:YOUR_API_KEY:[DEFAULT]')
   ```

#### Method B: From Network Tab
1. Open DevTools (F12) → **Network** tab
2. Create a new project in the dashboard
3. Look for the API request in Network tab
4. Check the **Request Headers** for `firebase-uid`

#### Method C: From Backend Logs
1. After logging in, check your backend terminal
2. The user creation/login will log the Firebase UID

### Step 3: Update Your SDK .env File

1. Open `z:\Final\converge-sdk\.env`

2. Replace the Firebase UID:
   ```env
   # Replace this with your ACTUAL Firebase UID from the dashboard
   VITE_TEST_FIREBASE_UID=your-real-firebase-uid-here
   ```

3. Also make sure the Project ID is valid:
   ```env
   # Get this from your dashboard after creating a project
   VITE_TEST_PROJECT_ID=your-real-project-id-here
   ```

### Step 4: Restart the SDK Dev Server

```powershell
cd z:\Final\converge-sdk
npm run dev
```

Now visit `http://localhost:5174` and it should work!

---

## 🔍 How Authentication Works

1. **User logs into dashboard** (frontend)
   - Firebase authenticates the user
   - Frontend calls `/api/auth/register` or `/api/auth/login`
   - User is created/found in MongoDB with their `firebaseUid`

2. **SDK makes API requests**
   - SDK sends `firebase-uid` in request headers
   - Backend middleware checks if user exists in database
   - If user exists → ✅ Allow request
   - If user doesn't exist → ❌ 401 Unauthorized

3. **For testing the SDK**:
   - You must use a `firebaseUid` that exists in your database
   - The easiest way is to login to your dashboard first
   - Then copy your Firebase UID to the SDK's `.env` file

---

## 📝 Quick Test Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 5173
- [ ] Logged into dashboard at http://localhost:5173
- [ ] Created at least one project
- [ ] Copied real Firebase UID to SDK `.env`
- [ ] Copied real Project ID to SDK `.env`
- [ ] Restarted SDK dev server
- [ ] Tested at http://localhost:5174

---

## 🎯 Example Working Configuration

**After logging into dashboard**, your `.env` should look like:

```env
VITE_API_URL=http://localhost:8000
VITE_TEST_FIREBASE_UID=AbC123xYz789RealFirebaseUID  # From your dashboard login
VITE_TEST_PROJECT_ID=67890abc123RealProjectID       # From a project you created
```

---

## 🚨 Common Mistakes

❌ **Using a random Firebase UID** → Won't work, user doesn't exist in DB
❌ **Not logging into dashboard first** → No user in database
❌ **Using expired/old Firebase UID** → User might have been deleted
✅ **Login to dashboard, copy your real UID** → Will work!
