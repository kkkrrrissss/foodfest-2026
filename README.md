# Christmas 2026 Food Fest expense tracker

A shared expense tracker for Krishika, Yesha, Umang and Yasin. Everyone signs in with a name and password, logs what they paid (with an optional receipt), and the total is split equally. People who are owed money can request payment, and the other person marks it paid.

It runs entirely in the browser on **Firebase's free plan** (Spark): Firebase Authentication for logins and Cloud Firestore for data. Receipts are stored as shrunk photos inside Firestore, so you do not need Firebase Storage (which now requires the paid Blaze plan).

## Files

| File | What it is |
|---|---|
| `index.html` | The app |
| `firebase-config.js` | Your Firebase settings, the team list, the currency |
| `firestore.rules` | Database security rules (only the four team accounts get in) |
| `server.ps1` | A tiny local web server for testing on Windows (not needed on GitHub) |

## 1. Set up Firebase (about 10 minutes)

1. Go to <https://console.firebase.google.com> and **Create a project**. You can turn off Google Analytics.
2. On the project home, click the **Web** icon (`</>`) to add a web app. Give it any nickname and skip Hosting. Firebase shows a `firebaseConfig = { ... }` block: copy those values into `firebase-config.js`.
3. **Build > Authentication > Get started > Sign-in method**: enable **Email/Password**.
4. **Authentication > Users > Add user**, four times. Use these emails, and choose a password (at least 6 characters) for each person:
   - `krishika@cxfoodfest2026.com`
   - `yesha@cxfoodfest2026.com`
   - `umang@cxfoodfest2026.com`
   - `yasin@cxfoodfest2026.com`

   On the sign-in screen people just pick their name and type the password; they never see the email.
5. Optional but recommended: **Authentication > Settings > User actions**, untick **Enable create (sign-up)** so nobody else can make an account. (The rules below already lock strangers out of the data either way.)
6. **Build > Firestore Database > Create database**. Choose a location near you (for India, `asia-south1` Mumbai) and **production mode**.
7. Open the **Rules** tab, replace everything with the contents of `firestore.rules`, and press **Publish**.

## 2. Test on your computer

The page uses JavaScript modules, so it must be served over `http://`, not opened as a file. In PowerShell, in this folder:

```powershell
powershell -ExecutionPolicy Bypass -File server.ps1
```

Then open <http://localhost:5173>. `localhost` is allowed by Firebase by default. To test as two people at once, use a normal window and a private/incognito window.

## 3. Put it on GitHub Pages

1. Create a GitHub repository and upload `index.html`, `firebase-config.js`, `firestore.rules` and `README.md`.
2. In the repository: **Settings > Pages > Build and deployment**: Source **Deploy from a branch**, branch **main**, folder **/ (root)**. Save. After a minute the site is at `https://<your-username>.github.io/<repo-name>/`.
3. Back in Firebase: **Authentication > Settings > Authorized domains > Add domain**, and add `<your-username>.github.io`. Without this, sign-in fails on the live site.
4. Send the link and each person's password to the team.

## Changing things later

- **Passwords**: Firebase console > Authentication > Users > the three-dot menu on a user > Reset password is email-based and these emails are not real, so instead delete the user and add them again with a new password. Their expenses stay.
- **Team members**: edit `MEMBERS` in `firebase-config.js`, add the account in Authentication, and add the email to `firestore.rules` (then Publish).
- **Currency**: change `CURRENCY` in `firebase-config.js`.

## Is the Firebase config secret?

No. The `apiKey` and other values in `firebase-config.js` identify your project; every Firebase web app ships them to the browser. Your data is protected by the sign-in plus `firestore.rules`, which only let the four team accounts read or write.
