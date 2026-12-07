# VenuJEE account, database and admin map

## Browser code layout

```text
index.html
src/
├── core/
│   └── firebase.js                 # Firebase app/Auth/Firestore bootstrap
├── database/
│   ├── README.md
│   └── venujee-data.js              # profile writes, sessions, activity, attempt API
├── features/
│   └── auth/
│       ├── auth.js                  # first-screen login, profile, confirmation, access guard
│       └── providers.js             # Google, email/guest hand-off, Phone OTP + reCAPTCHA
└── classes/
    └── class-11/
        └── content-loader.js        # loads auth.js after app features
firestore.rules                      # publish these rules in Firebase Console
```

## Firestore collection map

```text
admins/{adminUid}
users/{firebaseUid}
  ├── sessions/{sessionId}
  ├── activity/{eventId}
  ├── testAttempts/{attemptId}
  ├── pyqAttempts/{attemptId}
  └── classTestAttempts/{attemptId}

feedback/{feedbackId}       # public read; registered accounts only can create
helpRequests/{requestId}    # owner + admin read
reports/{reportId}          # owner + admin read
```

Each registered user's Firebase UID is the stable profile key. Repeat logins using that same Firebase account update the same profile and append session/activity records. Guest name/class are kept in sessionStorage, not the persistent `users` collection; Guest Auth persistence is set to SESSION.

## What is measured

- Login method, profile name/class, email/phone where Firebase Auth supplies them, created/last-login timestamps.
- One session per confirmed sign-in, with start/end, last seen, visible-tab time estimate.
- Activity events for profile confirmation, login, visits, help requests, reports and feedback.
- Attempt collections are ready for completed Mock Test, PYQ and Class Test submissions through `VENU_DATA.recordAttempt(kind, payload)`.

**Important current-content limitation:** the current Mock Test and PYQ routes are placeholders/Coming Soon and do not yet submit real attempts. Therefore their counts will remain zero until those test flows are implemented and call the attempt API. Class-test results also need their submit handler connected.

Session duration is an estimate of visible-page time, not a tamper-proof audit. A browser crash or forced close may prevent the final session write. Old records created before UID fields were added may not appear in per-user feedback/help history.

## Before the site can use the new database structure

1. In Firebase Console → Firestore Database → Rules, publish the repository's `firestore.rules` content. The rules allow public comment reading but reject comment creation by Firebase anonymous (guest) accounts; registered email/Google accounts can post.
2. In Authentication → Sign-in method, enable Google and Anonymous. Email/Password should remain enabled.
3. Phone OTP code is present, but this project is on Spark. Firebase Phone Authentication SMS may require linking billing / Blaze; do not upgrade until you choose to pay for SMS.
4. Verify that the existing admin UID document is still in `admins/{uid}` with `role: "admin"`.
5. Test a normal account, Google account, and guest account separately. Test Phone OTP only after billing is deliberately enabled.

Do not store passwords in Firestore. Never make the `users`, `sessions`, or `activity` collections publicly readable. The admin dashboard can read them only after the authenticated UID is verified against `admins/{uid}`.
