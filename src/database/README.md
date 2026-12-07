# VenuJEE database modules

Firebase Authentication owns credentials and verified identities. Firestore stores profile and learning activity.

## Collection map

- `admins/{uid}`: admin role marker; writes are managed in Firebase Console.
- `users/{uid}`: one persistent profile per Firebase UID.
- `users/{uid}/sessions/{sessionId}`: visits, login method, active state and approximate time spent.
- `users/{uid}/activity/{eventId}`: login, profile confirmation, feedback/help and learning events.
- `users/{uid}/testAttempts/{attemptId}`: completed mock-test attempts.
- `users/{uid}/pyqAttempts/{attemptId}`: completed PYQ attempts.
- `users/{uid}/classTestAttempts/{attemptId}`: completed class-test attempts.
- `feedback/{feedbackId}`: public comments; admin can review.
- `helpRequests/{requestId}`: private support requests; user and admin can read.
- `reports/{reportId}`: reports, when the report workflow is enabled.

Each permanent account uses its Firebase UID as the document key. Anonymous guest profile details stay in session storage and are not written to the permanent users collection.

The browser-side session duration is approximate. A tab/browser crash may prevent the final duration update. Do not treat client-side activity as tamper-proof or as exam-grade audit evidence.
