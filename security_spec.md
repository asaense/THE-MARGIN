# Security Specification & Payload-First TDD — CONNEXT — The Margin

## 1. Data Invariants
1. **Owner-Only PII Isolation**: `/users/{userId}` stores account email and preferences. Only `request.auth.uid == userId` with `request.auth.token.email_verified == true` may read, create, update, or delete that document.
2. **Master Gate Parent Existence**: Every subcollection record under `/users/{userId}/{sub}/{docId}` requires the parent `/users/{userId}` document to exist (`exists(...)`) and belong to the authenticated owner (`request.auth.uid == userId`).
3. **Strict Path ID Hygiene**: All path variables (`userId`, `bookId`, `lessonId`, `attemptId`, `entryId`, `itemId`, `achievementId`) must satisfy `isValidId()` (`<= 128` chars, `^[a-zA-Z0-9_\-]+$`).
4. **Immutable Ownership & Timestamps**: `createdAt`, `discoveredAt`, and `unlockedAt` must equal `request.time` on create and remain unchanged on update; `updatedAt` must equal `request.time` on both create and update.
5. **Terminal State Locking**: Completed `ChallengeAttempt` documents (`status == 'completed'`) cannot be modified after completion (users create a new attempt record instead); drafts (`status == 'draft'`) can transition once to `'completed'` or update answers/responseText.
6. **Bounded Arrays & Strings**: `completedModuleIds` (`<= 50`), `linkedConnectorIds` (`<= 20`), `answers` (`<= 30` keys), `content` (`<= 5000` chars), `responseText` (`<= 4000` chars).

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated Read**: `get(/users/alice)` with `auth == null`.
2. **Cross-User PII Read**: `get(/users/alice)` signed in as `bob`.
3. **Unverified Email Write**: `set(/users/alice)` with `email_verified: false`.
4. **Shadow Ghost Field Injection**: `set(/users/alice, { ..., role: "admin" })`.
5. **Client-Forged Timestamp**: `set(/users/alice, { ..., createdAt: "2020-01-01T00:00:00Z" })`.
6. **Negative / Excessive Knowledge Shards**: `update(/users/alice, { knowledgeShards: -50 })` or `999999999`.
7. **Orphaned Subcollection Write**: `set(/users/alice/journalEntries/e1)` before `/users/alice` exists.
8. **ID Poisoning Attack**: `set(/users/alice/journalEntries/<2KB string>)`.
9. **Immutable Timestamp Mutation**: `update(/users/alice/journalEntries/e1, { createdAt: request.time })`.
10. **Completed Attempt Tampering**: `update(/users/alice/challengeAttempts/att1, { score: 100 })` when `existing().status == 'completed'`.
11. **Unbounded Array / Type Injection**: `set(/users/alice/journalEntries/e1, { ..., linkedConnectorIds: [123, 456] })`.
12. **Blanket Collection Query Scrape**: `list(/users)` or `list(/users/alice/journalEntries)` signed in as `bob`.
