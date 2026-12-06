# Architecture & Design Guide

Welcome! This document explains how **PetAdopt** is structured, how roles and data flow end-to-end, and where contributors can jump in with new features.

---

## System Overview

```mermaid
flowchart LR
  User["Visitor / User / Admin (Browser)"] --> Next["Next.js 14 App Router (GitHub Pages)"]
  User --> GIS["Google Identity Services (id_token)"]
  Next -->|"REST JSON + Bearer JWT"| API["Express API (Render)"]
  GIS -->|"POST /api/auth/google"| API
  API -->|"tokeninfo verify"| Google["Google OAuth2"]
  API -->|"Mongoose ODM"| DB["MongoDB Atlas (PetAdoption)"]
```

---

## Frontend Structure (Next.js 14 App Router)

```text
src/
├── app/                 # App Router routes, SEO metadata, sitemap.js, robots.js
├── views/               # Client page views (LandingPage, PetDetailsPage, Dashboards)
├── components/
│   ├── ui/              # Shared UI primitives (StatusBadge, ConfirmDialog, PetCardSkeleton, EmptyState)
│   ├── GoogleSignInButton.js
│   ├── Navbar.js
│   └── ProtectedRoute.js
├── context/             # AuthContext, PetsContext, ApplicationsContext, UIContext
├── services/api/        # Shared apiClient + auth/pets/applications services
└── lib/config.js        # Centralized URLs, basePath, and OAuth client config
```

---

## Roles & RBAC Matrix

| Role | Capabilities | Protected Routes / Guards |
|---|---|---|
| **Visitor** | Browse, search, and filter available pets; view pet details | Public `/`, `/pet`, `/login`, `/signup` |
| **User** (`role: 'user'`) | Sign up/in (Email or Google OAuth), apply for adoption, view & withdraw own applications | `ProtectedRoute requiredRole="user"` (`/dashboard`), `authMiddleware` |
| **Admin** (`role: 'admin'`) | Full Pet CRUD (`create`, `edit`, `delete`, `isFeatured`), review all applications, approve/reject with `adminNotes`, view stats | `ProtectedRoute requiredRole="admin"` (`/admin`), `authMiddleware + adminMiddleware` |

---

## Ideas & Roadmap for Contributors

- **Saved / Favorite Pets:** Bookmark pets in `UserDashboard` (persisted in MongoDB).
- **Email Notifications:** Notify applicants when an application is `Approved` or `Rejected`.
- **Cloud Image Upload:** Replace base64 storage with S3 / Cloudinary presigned uploads.
- **E2E Tests:** Add Playwright smoke tests for Visitor, User, and Admin flows.
- **Accessibility & Dark Mode:** Keyboard focus traps on modals and theme toggle.

See [CONTRIBUTING.md](./CONTRIBUTING.md) to get started!
