# Contributing to PetAdopt Frontend

Thank you for your interest in contributing! Please follow this workflow so every change is tested and reviewed cleanly.

## Branching & PR Workflow

1. **Pick or open an Issue** (new issues start with the `needs-review` label).
2. **Branch from `staging`:**
   ```bash
   git checkout staging
   git pull origin staging
   git checkout -b feat/<issue-number>-short-description
   ```
3. **Open a Pull Request into `staging`** (`--base staging`).
   - `main` is protected and only updated via promotion PRs from `staging`.
   - Every PR must pass GitHub Actions CI (`npm test` + `npm run build`).

## Local Setup

```bash
npm ci
cp .env.example .env
# Set NEXT_PUBLIC_API_URL=http://localhost:5000 (or Render URL)
npm run dev
```

## Running Tests & Production Build

```bash
npm test
npm run build
```

## Code & UI Guidelines

- Reuse shared UI primitives in `src/components/ui/` (`StatusBadge`, `ConfirmDialog`, `PetCardSkeleton`, `EmptyState`).
- Use `src/services/api/apiClient.js` for all API calls (never create duplicate Axios instances).
- Keep SEO metadata (`src/app/*/page.js`) and `src/app/sitemap.js` accurate when adding public routes.
