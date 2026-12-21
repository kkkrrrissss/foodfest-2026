// 1) Paste the "firebaseConfig" object from Firebase console > Project settings > Your apps.
//    These values are not secret: Firebase web apps always ship them to the browser.
//    What keeps your data safe is firestore.rules.
export const firebaseConfig = {
  apiKey: "AIzaSyCar7cbYgV3Tl7hkLgeN3HXHuSctA6vamg",
  authDomain: "foodfest-2026.firebaseapp.com",
  projectId: "foodfest-2026",
  storageBucket: "foodfest-2026.firebasestorage.app",
  messagingSenderId: "639442781291",
  appId: "1:639442781291:web:c4052aa0c921110c7d1d2e"
};

// 2) Each person signs in as <id>@EMAIL_DOMAIN. Create these exact users in
//    Firebase console > Authentication > Users > Add user. No email is ever sent to them.
export const EMAIL_DOMAIN = "cxfoodfest2026.com";

// 3) The team. Costs are split equally between everyone here.
//    If you change this list, update the emails in firestore.rules too.
export const MEMBERS = [
  { id: "krishika", name: "Krishika" },
  { id: "yesha", name: "Yesha" },
  { id: "umang", name: "Umang" },
  { id: "yasin", name: "Yasin" }
];

// 3b) View-only people (e.g. a manager). They can see everything but change nothing,
//     and are not part of the split. Sign-in email: <id>@EMAIL_DOMAIN.
//     If you change this list, update isViewer() in firestore.rules too.
export const VIEWERS = [
  { id: "manager", name: "Manager" }
];

// 4) The organiser. Only this person can log an expense as paid by someone else,
//    and edit or delete anyone's expenses. Everyone else can only do that for their own.
//    If you change this, change isAdmin() in firestore.rules too.
export const ADMIN = "krishika";

export const CURRENCY = "₹";
