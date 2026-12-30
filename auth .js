// ============================================================
// JyotishSetu — Auto-Popup Firebase Authentication (auth.js)
// ============================================================
// 1. Is file mein niche apna firebaseConfig paste karein.
// 2. Is file ko GitHub par 'auth.js' naam se upload karein.
// 3. Apni index.html mein </body> se theek pehle ye 1 line jodein:
//    <script type="module" src="auth.js"></script>
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  AQ.Ab8RN6LV64Zc8N40E8MRFwRrJqI7p9-Apq_B6r_qM3QPvE4l7g
  authDomain: "the-vedora.firebaseapp.com",
  projectId: "the-vedora",
  storageBucket: "the-vedora.firebasestorage.app",
  messagingSenderId: "202716513413",
  appId: "1:202716513413:web:45f66759db6efc453815ec",
  measurementId: "G-MLQYMKZ1QQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

function showAuthToast(message, isError = false) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");
  const toastIcon = document.getElementById("toastIcon");

  if (toast && toastMsg) {
    toastMsg.textContent = message;
    if (toastIcon) toastIcon.textContent = isError ? "⚠️" : "✨";
    toast.classList.remove("hidden");
    clearTimeout(window._authToastTimer);
    window._authToastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3500);
  } else {
    alert(message);
  }
}

function injectAuthUI() {
  if (document.getElementById("jsAuthModal")) return;

  // 1. Header Login Button
  const headerControls =
    document.querySelector("header .flex.items-center.gap-2.shrink-0") ||
    document.querySelector("header");

  const authBtnWrapper = document.createElement("div");
  authBtnWrapper.id = "jsAuthWrapper";
  authBtnWrapper.className = "relative flex items-center";
  authBtnWrapper.innerHTML = `
    <button id="jsAuthBtn" type="button"
      class="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition cursor-pointer">
      <span>🔐</span>
      <span id="jsAuthBtnText">Login</span>
    </button>
  `;
  if (headerControls) headerControls.appendChild(authBtnWrapper);

  // 2. Auto-Popup Auth Modal
  const modal = document.createElement("div");
  modal.id = "jsAuthModal";
  modal.className =
    "fixed inset-0 z-50 hidden items-center justify-center bg-black/70 backdrop-blur-sm p-4";

  modal.innerHTML = `
    <div class="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-amber-200 overflow-hidden fade-in">
      <div class="cosmic-header text-white px-5 py-4 flex items-center justify-between">
        <div>
          <h3 class="text-base font-extrabold">JyotishSetu में स्वागत है</h3>
          <p class="text-[11px] text-amber-200/90">आगे बढ़ने के लिए लॉगिन करें</p>
        </div>
        <button id="jsCloseAuthModal" type="button"
          class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold cursor-pointer">
          ✕
        </button>
      </div>

      <!-- Logged-out View -->
      <div id="jsLoggedOutView" class="p-5 space-y-4">
        <button id="jsGoogleLoginBtn" type="button"
          class="w-full flex items-center justify-center gap-2.5 border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-2.5 px-4 rounded-xl text-sm transition shadow-sm cursor-pointer">
          <svg class="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.86-3c-.98.66-2.23 1.06-3.42 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          </svg>
          <span>Google से लॉगिन करें</span>
        </button>

        <div class="flex items-center gap-3 text-xs text-slate-400">
          <div class="h-px bg-slate-200 flex-1"></div>
          <span>या Email से</span>
          <div class="h-px bg-slate-200 flex-1"></div>
        </div>

        <div class="grid grid-cols-2 bg-amber-50 p-1 rounded-xl border border-amber-200 text-xs font-bold">
          <button id="jsTabLogin" type="button" class="py-1.5 rounded-lg bg-amber-600 text-white transition cursor-pointer">Login</button>
          <button id="jsTabSignup" type="button" class="py-1.5 rounded-lg text-amber-900 transition cursor-pointer">नया अकाउंट (Sign Up)</button>
        </div>

        <form id="jsEmailAuthForm" class="space-y-3">
          <div id="jsNameFieldWrap" class="hidden">
            <label class="block text-xs font-semibold text-slate-700 mb-1">पूरा नाम</label>
            <input id="jsAuthName" type="text" placeholder="उदा. राहुल शर्मा"
              class="w-full rounded-xl border border-amber-200 bg-amber-50/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input id="jsAuthEmail" type="email" required placeholder="name@example.com"
              class="w-full rounded-xl border border-amber-200 bg-amber-50/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input id="jsAuthPassword" type="password" required minlength="6" placeholder="कम से कम 6 अक्षर"
              class="w-full rounded-xl border border-amber-200 bg-amber-50/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
          <p id="jsAuthError" class="text-xs text-rose-600 font-medium hidden"></p>
          <button id="jsEmailSubmitBtn" type="submit"
            class="w-full saffron-btn font-bold py-2.5 rounded-xl shadow text-sm transition cursor-pointer">
            Login करें
          </button>
        </form>
      </div>

      <!-- Logged-in Profile View -->
      <div id="jsLoggedInView" class="p-5 space-y-4 hidden text-center">
        <div class="w-16 h-16 mx-auto rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center overflow-hidden text-2xl font-bold text-amber-800" id="jsUserAvatar">
          👤
        </div>
        <div>
          <h4 id="jsUserName" class="text-base font-extrabold text-indigo-950">User</h4>
          <p id="jsUserEmail" class="text-xs text-slate-500 mt-0.5">user@example.com</p>
        </div>
        <button id="jsLogoutBtn" type="button"
          class="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition shadow cursor-pointer">
          Logout करें
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  let isSignupMode = false;
  let hasAutoOpened = false;

  const openModal = () => {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };
  const closeModal = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.getElementById("jsAuthError").classList.add("hidden");
  };

  document.getElementById("jsAuthBtn").addEventListener("click", openModal);
  document.getElementById("jsCloseAuthModal").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  const tabLogin = document.getElementById("jsTabLogin");
  const tabSignup = document.getElementById("jsTabSignup");
  const nameWrap = document.getElementById("jsNameFieldWrap");
  const submitBtn = document.getElementById("jsEmailSubmitBtn");

  tabLogin.addEventListener("click", () => {
    isSignupMode = false;
    tabLogin.className = "py-1.5 rounded-lg bg-amber-600 text-white transition cursor-pointer";
    tabSignup.className = "py-1.5 rounded-lg text-amber-900 transition cursor-pointer";
    nameWrap.classList.add("hidden");
    submitBtn.textContent = "Login करें";
  });

  tabSignup.addEventListener("click", () => {
    isSignupMode = true;
    tabSignup.className = "py-1.5 rounded-lg bg-amber-600 text-white transition cursor-pointer";
    tabLogin.className = "py-1.5 rounded-lg text-amber-900 transition cursor-pointer";
    nameWrap.classList.remove("hidden");
    submitBtn.textContent = "नया अकाउंट बनाएं";
  });

  document.getElementById("jsGoogleLoginBtn").addEventListener("click", async () => {
    const errEl = document.getElementById("jsAuthError");
    errEl.classList.add("hidden");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      showAuthToast(`स्वागत है, ${result.user.displayName || "User"}!`);
      closeModal();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
    }
  });

  document.getElementById("jsEmailAuthForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("jsAuthError");
    errEl.classList.add("hidden");

    const email = document.getElementById("jsAuthEmail").value.trim();
    const password = document.getElementById("jsAuthPassword").value;
    const name = document.getElementById("jsAuthName").value.trim();

    try {
      if (isSignupMode) {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name) await updateProfile(cred.user, { displayName: name });
        showAuthToast(`अकाउंट बन गया! स्वागत है, ${name || email}`);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        showAuthToast("सफलतापूर्वक लॉगिन हो गया!");
      }
      closeModal();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove("hidden");
    }
  });

  document.getElementById("jsLogoutBtn").addEventListener("click", async () => {
    await signOut(auth);
    showAuthToast("आप लॉगआउट हो गए हैं।");
    closeModal();
  });

  // Auth State Observer — Website kholte hi auto-popup agar user login nahi hai
  onAuthStateChanged(auth, (user) => {
    window.jyotishUser = user || null;
    const btnText = document.getElementById("jsAuthBtnText");
    const loggedOutView = document.getElementById("jsLoggedOutView");
    const loggedInView = document.getElementById("jsLoggedInView");
    const userName = document.getElementById("jsUserName");
    const userEmail = document.getElementById("jsUserEmail");
    const userAvatar = document.getElementById("jsUserAvatar");

    if (user) {
      const displayName = user.displayName || user.email.split("@")[0];
      btnText.textContent = displayName.split(" ")[0];
      loggedOutView.classList.add("hidden");
      loggedInView.classList.remove("hidden");
      userName.textContent = displayName;
      userEmail.textContent = user.email;
      if (user.photoURL) {
        userAvatar.innerHTML = `<img src="${user.photoURL}" alt="Profile" class="w-full h-full object-cover" />`;
      } else {
        userAvatar.textContent = displayName.charAt(0).toUpperCase();
      }
      closeModal();
    } else {
      btnText.textContent = "Login";
      loggedOutView.classList.remove("hidden");
      loggedInView.classList.add("hidden");
      if (!hasAutoOpened) {
        hasAutoOpened = true;
        openModal();
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", injectAuthUI);
} else {
  injectAuthUI();
  openmodal();
}
