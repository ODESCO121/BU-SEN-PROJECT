# 🎓 Smart Student Survival Hub

A complete student productivity web app built with HTML, CSS, JavaScript and Firebase.

---

## Features
- 🔐 Signup & Login (Firebase Auth)
- 📄 PDF course import (auto-reads registration form)
- 📊 CGPA tracker with live grade calculation
- 📅 Weekly timetable (Mon–Fri with rooms & times)
- 🔔 Deadline reminders with countdowns
- 🌤️ Daily motivational quotes
- 😊 Mood tracker & wellness resources
- 🌙 Dark mode (persists across pages)
- 📱 Mobile responsive

---

## Project Structure

```
student-hub/
├── index.html           ← Landing / homepage
├── css/
│   └── style.css        ← All styles
├── js/
│   ├── firebase-config.js  ← YOUR Firebase config goes here
│   ├── theme.js            ← Dark mode toggle
│   └── dashboard.js        ← Quotes, tabs, timetable logic
└── pages/
    ├── signup.html      ← Sign up page
    ├── login.html       ← Log in page
    ├── upload.html      ← PDF course import
    └── dashboard.html   ← Main student dashboard
```

---

## Setup Instructions

### Step 1 — Create a Firebase project
1. Go to https://console.firebase.google.com
2. Click **Add project** → give it a name (e.g. `student-hub`)
3. Disable Google Analytics (optional) → **Create project**

### Step 2 — Enable Authentication
1. In your Firebase project, go to **Build → Authentication**
2. Click **Get started**
3. Under **Sign-in method**, enable **Email/Password**

### Step 3 — Create Firestore database
1. Go to **Build → Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (you can add rules later)
4. Select a region close to Nigeria (e.g. `europe-west1`)

### Step 4 — Get your Firebase config
1. Go to **Project settings** (gear icon)
2. Scroll to **Your apps** → click **</>** (web app)
3. Register the app, then copy the `firebaseConfig` object

### Step 5 — Add config to the project
Open `js/firebase-config.js` and replace the placeholder values:

```js
export const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### Step 6 — Run the project
Because the app uses ES modules (`import/export`), you need to serve it over HTTP.

**Option A — VS Code Live Server (easiest)**
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

**Option B — Python (if installed)**
```bash
cd student-hub
python -m http.server 8080
# Open http://localhost:8080
```

**Option C — Node.js**
```bash
npx serve student-hub
```

---

## Deploying Online (Free)

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # set public dir to: . (current folder)
firebase deploy
```

### Netlify (drag and drop)
1. Go to https://netlify.com
2. Drag the `student-hub` folder into the deploy area
3. Done — your site is live!

---

## Customising the Timetable
The timetable in `pages/dashboard.html` is pre-loaded with Stanley's Babcock University schedule.
To change it, find the `<!-- TIMETABLE TAB -->` section and edit the `.class-card` blocks.

---

## Firestore Security Rules (for production)
Replace test mode rules with:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

Built for Nigerian university students 🇳🇬
