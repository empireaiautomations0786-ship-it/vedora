// auth.js - Firebase Compat Authentication + Admin Protection
// अपनी Firebase Console (Project Settings -> Your apps) से ये values यहाँ पेस्ट करें:
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// यहाँ अपनी (Admin) की असली Email ID डालें। सिर्फ यही Email Admin Panel देख पाएगा:
const ADMIN_EMAILS = [
  "YOUR_ADMIN_EMAIL@gmail.com"
];

// Initialize Firebase safely
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = typeof firebase !== 'undefined' ? firebase.auth() : null;

// Helper: Check if logged-in user is Admin
function isAdminUser(user) {
  if (!user || !user.email) return false;
  return ADMIN_EMAILS.map(e => e.toLowerCase()).includes(user.email.toLowerCase());
}

// Check auth state and protect pages (including Admin Panel visibility)
function initAuthGuard(requireAuth = false, requireAdmin = false) {
  if (!auth) {
    console.error("Firebase Auth load nahi hua. index.html / login.html mein compat scripts check karein.");
    return;
  }

  auth.onAuthStateChanged((user) => {
    const userDisplay = document.getElementById("user-email-display");
    const loginBtn = document.getElementById("nav-login-btn");
    const logoutBtn = document.getElementById("nav-logout-btn");
    const adminBtn = document.getElementById("nav-admin-btn");
    const adminSection = document.getElementById("admin-panel-section");

    if (user) {
      if (userDisplay) userDisplay.textContent = user.displayName || user.email;
      if (loginBtn) loginBtn.style.display = "none";
      if (logoutBtn) logoutBtn.style.display = "inline-block";

      const admin = isAdminUser(user);
      // Show Admin button/section ONLY to Admin
      if (adminBtn) adminBtn.style.display = admin ? "inline-block" : "none";
      if (adminSection) adminSection.style.display = admin ? "block" : "none";

      // If page strictly requires Admin and user is not Admin -> redirect home
      if (requireAdmin && !admin) {
        alert("Access Denied: यह पेज सिर्फ एडमिन के लिए है।");
        window.location.href = "index.html";
      }
    } else {
      if (userDisplay) userDisplay.textContent = "";
      if (loginBtn) loginBtn.style.display = "inline-block";
      if (logoutBtn) logoutBtn.style.display = "none";
      if (adminBtn) adminBtn.style.display = "none";
      if (adminSection) adminSection.style.display = "none";

      if (requireAuth || requireAdmin) {
        window.location.href = "login.html";
      }
    }
  });
}

// Email/Password Sign In
function loginWithEmail(email, password) {
  return auth.signInWithEmailAndPassword(email, password);
}

// Email/Password Sign Up
function signupWithEmail(email, password) {
  return auth.createUserWithEmailAndPassword(email, password);
}

// Google Sign In
function loginWithGoogle() {
  const provider = new firebase.auth.GoogleAuthProvider();
  return auth.signInWithPopup(provider);
}

// Logout
function logoutUser() {
  if (!auth) return;
  auth.signOut().then(() => {
    window.location.href = "login.html";
  }).catch((err) => {
    console.error("Logout error:", err);
  });
}
