<div align="center">

# Document Expiry Tracker 🛡️📄

**A privacy-first, AI-powered document expiration tracker built with Next.js 14, TypeScript, Google Gemini Vision, Clerk, and the Google Calendar API — engineered around client-side image compression (~5 MB to ~100 KB) and zero-retention storage.**

[![Live Demo](https://img.shields.io/badge/Demo-Live_App-0070f3?style=flat-square&logo=vercel)](https://document-expiry-tracker-iota.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Gemini AI](https://img.shields.io/badge/AI-Gemini_Vision-8E75B2?style=flat-square&logo=googlegemini)](https://ai.google.dev/)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=flat-square&logo=clerk)](https://clerk.com/)
[![Google Calendar](https://img.shields.io/badge/Sync-Google_Calendar_API-4285F4?style=flat-square&logo=googlecalendar)](https://developers.google.com/calendar)

</div>

---

## 📊 Performance & Privacy Highlights

| Area | Metric / Impact | Engineering Implementation |
| :--- | :--- | :--- |
| **Upload Payload Compression** | **~98% smaller payloads** (`~5 MB → ~100 KB`) | Client-side HTML5 `<canvas>` downscaling into Base64 strings before network transmission |
| **Server-Side PII Footprint** | **0 bytes retained** in cloud databases | Stateless Gemini Vision OCR + user-scoped browser `localStorage` (`expiryDocs_${user.id}`) |
| **AI Extraction Pipeline** | **Structured `YYYY-MM-DD` metadata parsing** | Gemini Vision prompt engineering with automated multi-model fallback chain |
| **Automated Renewal Alerts** | **Multi-stage reminders** (`30-day` & `7-day`) | Google OAuth 2.0 + Google Calendar API event provisioning |

---

## 📸 System Architecture

![Document Expiry Tracker System Architecture](./public/architecture.png)

---

## ✨ Core Features

- **Structured AI OCR & Human-in-the-Loop Review:** Drag-and-drop or upload document images to automatically extract document type and expiration dates via **Gemini Vision structured prompt parsing**, followed by a confirmation modal (`ReviewModal`) before saving.
- **Zero-Retention Client-Side Privacy:** Compresses high-resolution smartphone photos (`~5 MB`) down to `~100 KB` Base64 strings in-browser and purges raw payloads immediately after inference—persisting only minimal metadata (`docType`, `nickname`, `expiryDate`, `familyMember`) in user-scoped `localStorage` isolated via **Clerk Auth**.
- **Multi-Stage Google Calendar Sync:** Integrates **Google OAuth 2.0** and the **Google Calendar API** to schedule automated **30-day and 7-day** pre-expiry reminders directly onto the user's personal calendar.
- **Executive Analytics Dashboard & Family Tracking:** Tracks **Total Tracked**, **Action Required** (`<= 30` days or expired), and **Safe** (`> 30` days) documents with urgency filters, family member grouping, and direct links to official renewal portals (Parivahan, Passport Seva).
- **Storage Inspector & Manual Entry Fallback:** Built-in Storage Inspector for full client-data transparency, plus manual entry for digital subscriptions and non-image renewals.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 14 (App Router, API Routes), TypeScript, Node.js 20 LTS |
| **AI & Structured OCR** | Google Gemini Vision API (Structured Prompt Parsing + Multi-Model Fallback) |
| **Authentication & Sync** | Clerk Auth (User-Scoped Sessions), Google OAuth 2.0, Google Calendar API |
| **Client Processing & State** | HTML5 `<canvas>` Image Pipeline, Schema-Validated Browser `localStorage` |
| **UI & Styling** | Tailwind CSS, Lucide React Icons |

---

## ⚡ Engineering Challenges & Solutions

### 1. Cutting Upload Payloads by ~98% with Client-Side HTML5 Canvas Compression
- **Challenge:** Uploading raw `~5 MB` smartphone photos directly to Next.js serverless routes risks payload-size rejections (`413 Payload Too Large`) and inflates multimodal token latency.
- **Solution:** Engineered a client-side **HTML5 `<canvas>`** downscaling pipeline that resizes and compresses images from `~5 MB` down to `~100 KB` Base64 strings (~98% payload reduction) directly in the browser prior to calling `/api/extract`, preserving image transparency so light-colored document text remains legible.

### 2. Resilient Structured Metadata Extraction with Gemini Vision
- **Challenge:** Real-world IDs and certificates vary widely in layout and date formatting, and single-model API endpoints can experience transient rate limits or latency spikes.
- **Solution:** Built a server-side extraction route combining strict structured prompt parsing (normalizing dates to `YYYY-MM-DD`) with a resilient **Gemini model fallback chain**, surfacing low-confidence or unreadable scans cleanly to the user confirmation modal.

### 3. Zero-Retention User Isolation & Tamper-Safe Local Persistence
- **Challenge:** Storing sensitive identity documents in a centralized backend introduces breach liability, while raw `localStorage` can break the UI if manually edited or corrupted.
- **Solution:** Partitioned client storage per authenticated **Clerk** session (`expiryDocs_${user.id}`), added defensive schema validation on load to filter malformed records without runtime crashes, and paired local persistence with **Google OAuth 2.0 Calendar** sync so reminders remain reliable across devices without storing PII on a server.

---

## 🚀 Getting Started Locally

### 1. Prerequisites
- **Node.js:** `v20.x` LTS or higher
- **API Credentials:** Google Gemini API Key, Clerk Auth Keys, and Google Cloud OAuth 2.0 Client credentials (with Google Calendar API enabled)

### 2. Installation & Setup

```bash
# Clone the repository
git clone [https://github.com/harsh-1214/Document-Expiry-Tracker.git](https://github.com/harsh-1214/Document-Expiry-Tracker.git)
cd Document-Expiry-Tracker

# Install dependencies
npm install

# Run the development server
npm run dev
```

### 3. Environment Variables
Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY="your_gemini_api_key"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

GOOGLE_CLIENT_ID="your_google_oauth_client_id"
GOOGLE_CLIENT_SECRET="your_google_oauth_client_secret"
```
