# Converge SDK - Environment Setup

## 📝 Environment Variables

The Converge SDK is a **library package** and doesn't require environment variables when published to NPM. However, for **local development and testing**, you can use a `.env` file.

---

## 🔧 For Local Development

### 1. Create `.env` file

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 2. Configure Variables

Edit `.env` and add your test values:

```env
# API URL for testing (your backend server)
VITE_API_URL=http://localhost:8000

# Test Firebase UID (for testing the SDK locally)
VITE_TEST_FIREBASE_UID=your-firebase-uid-from-dashboard

# Test Project ID (from your dashboard)
VITE_TEST_PROJECT_ID=your-project-id-from-dashboard
```

### 3. Get Test Values

1. **VITE_API_URL**: Your local backend URL (default: `http://localhost:8000`)
2. **VITE_TEST_FIREBASE_UID**: 
   - Login to your dashboard at `http://localhost:5173`
   - Your Firebase UID will be in the browser console or user profile
3. **VITE_TEST_PROJECT_ID**:
   - Create a project in your dashboard
   - Copy the Project ID from the project settings

### 4. Run Development Server

```bash
npm run dev
```

This will start a test page at `http://localhost:5174` where you can see the SDK component in action.

---

## 📦 For Published Package

When developers install your package via NPM:

```bash
npm install @dharanidharansr/converge
```

They **don't need** a `.env` file for the SDK. Instead, they pass values as props:

```jsx
import { ConvergeFeedback } from "@dharanidharansr/converge";
import "@dharanidharansr/converge/dist/converge.css";

function App() {
  return (
    <ConvergeFeedback
      projectId="their-project-id"      // From their dashboard
      firebaseUid="their-firebase-uid"  // Their user's Firebase UID
      theme="light"                      // Optional: light or dark
    />
  );
}
```

---

## 🔍 How It Works

### During Development (in this repo)
- `VITE_API_URL` in `ConvergeFeedback.jsx` reads from `.env`
- Used for testing the component locally

### After Publishing (in user's app)
- Users pass `projectId` and `firebaseUid` as props
- The SDK connects to the production API
- No environment variables needed by end users

---

## 🛠️ Development Workflow

1. **Setup environment**:
   ```bash
   npm install
   cp .env.example .env
   # Edit .env with your test values
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Make changes** to components in `src/components/`

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Publish to NPM**:
   ```bash
   npm publish --access public
   ```

---

## ⚠️ Important Notes

- The `.env` file is **only for local development**
- It's already in `.gitignore` and won't be published
- End users of your package **don't need** a `.env` file
- The built package in `dist/` doesn't include environment variables

---

## 📚 Files

- `.env.example` - Template for environment variables
- `.env` - Your local environment variables (git-ignored)
- `src/main.jsx` - Test/demo page for local development
- `index.html` - HTML wrapper for development server

---

## 🔗 Related

- Main project README: `../README.md`
- Frontend dashboard: `../frontend/`
- Backend API: `../backend/`
