# VenuJEE Hybrid Dynamic Architecture

## Approved settings
- Hosting: hybrid; keep the static frontend and add a secure backend.
- Migration: all existing academic content, using lossless migration and retaining original modules as fallback.
- AI: Google Gemini + Groq, called only from a server-side worker.
- Publishing: admin approval is mandatory; AI output remains a draft.

## Preservation rules
1. Keep the current home page, book/notes layout, navigation, language switch and visual engines.
2. Do not delete or rewrite source chapter modules during migration.
3. Migrate existing content as data without paraphrasing or changing academic meaning.
4. Class 12 and existing Mock Test/PYQ content must be copied losslessly and compared before any dynamic route replaces its static view.
5. Keep static content as fallback until each migrated section passes parity checks.
6. Never expose Gemini/Groq API keys in browser code, Git history or Firestore.

## Target architecture
- Static frontend: current HTML/CSS/classic JavaScript and existing renderers.
- Firebase Auth: student and admin identity.
- Firestore: content drafts, published content, users, attempts and audit records.
- Firebase Storage: source PDFs, extracted diagrams and approved media.
- Server-side AI gateway: separately deployed Worker/API with provider keys stored as server secrets.
- Workflow: uploaded -> extracting -> draft -> pending -> published, or rejected/needs-review.

## Content schema v1
Collections: contentDrafts, publishedContent, contentJobs, contentAssets.
Each content document carries schemaVersion, contentType, classLevel, subject, chapterId, optional topicId, bilingual title, ordered blocks, assets, source, status, version, author and timestamps.

## Phases
1. Safe CMS foundation: schema, draft queue, explicit approval/publish, Firestore and Storage rules.
2. Student-side dynamic renderer: read only publishedContent and adapt to current Notes/Test renderers.
3. Lossless migration: inventory all chapters/topics/examples/formulas/exercises/diagrams/models; export with source provenance; compare counts, IDs, bilingual text, formulas and asset references.
4. PDF ingestion: private source PDF upload, text extraction, page images, OCR, diagram extraction and equation parsing; all output remains draft.
5. AI processing: Gemini for multimodal PDF/page understanding and topic grouping; Groq for schema normalization and validation assistance; deterministic validation after providers; usage caps, retry limits and per-job audit logs.
6. Production hardening: role-based permissions, rate limits, upload limits, backup/restore, monitoring, emulator security tests and Android/browser acceptance tests.

## Initial status
Phase 1 scaffolding is being added on feature/hybrid-dynamic-foundation. This branch does not deploy services, migrate production data or publish content.
