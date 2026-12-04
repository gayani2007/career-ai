# CareerPath — Software Testing & QA Report

**Test Framework Stack:** Vitest `v5.1.2`, React Testing Library `v16.3.3`, User Event `v14.6.14`, jsdom `v31.0.1`, Supertest `v7.3.2`, V8 Coverage (`@vitest/coverage-v8`).

---

## 1. Executive Summary

| Metric | Actual Executed Result |
|---|---|
| **Test Files Executed** | 4 (`tests/unit/filters.test.ts`, `tests/unit/verifiedData.test.ts`, `tests/integration/api.test.ts`, `tests/functional/components.test.tsx`) |
| **Total Tests Executed** | **50** |
| **Passed** | **50** |
| **Failed** | **0** |
| **Statement Coverage** | **86.24%** |
| **Branch Coverage** | **83.05%** |
| **Function Coverage** | **82.73%** |
| **Line Coverage** | **87.54%** |
| **TypeScript Check (`npm run lint`)** | Passed (`tsc --noEmit` exit code 0) |
| **Dependency Audit (`bun audit`)** | 0 vulnerabilities across 261 packages |

---

## 2. How to Run the Tests

```bash
# Run the full automated test suite once
npm test

# Run tests in interactive watch mode during development
npm run test:watch

# Run tests with V8 code coverage report
npm run test:coverage

# Run TypeScript static type validation
npm run lint

# Build production bundle
npm run build
```

---

## 3. Test Suite Architecture

```text
tests/
├── setup.ts                         # Global Testing Library cleanup and safe DOM mocks
├── unit/
│   ├── filters.test.ts              # 16 unit tests: filtering, input validation, AI schema & URL safety
│   └── verifiedData.test.ts         # 4 unit tests: dataset integrity, uniqueness, Telangana coverage, HTTPS links
├── integration/
│   └── api.test.ts                  # 18 integration & security tests: Express routes, Gemini error mapping, JSON/payload/rate limits
└── functional/
    └── components.test.tsx          # 12 UI functional & edge-case tests: navigation, filters, forms, XSS safety, error retries
```

---

## 4. Test Cases & Verified Outcomes

### A. Unit Tests (20 tests — 20 Passed, 0 Failed)

| ID | Area | Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| UT-01 | Career Filter | Empty query & `All` domain | Returns all 8 verified career fields | Returned 8 items | Passed |
| UT-02 | Career Filter | Domain `Law & Public Policy` + query `clat` | Returns matching `law-policy` item case-insensitively | Returned 1 matching item | Passed |
| UT-03 | Career Filter | Non-existent keyword | Returns `[]` cleanly | Returned `[]` | Passed |
| UT-04 | College Filter | Combined `Telangana` + `Hyderabad` + `Polytechnic` | Returns only matching Hyderabad Polytechnics | Returned matching subset | Passed |
| UT-05 | College Filter | Keyword `UCEED` | Matches `IIT Hyderabad` | Matched `iit-hyderabad` | Passed |
| UT-06 | College Filter | Impossible state/district pairing | Returns `[]` | Returned `[]` | Passed |
| UT-07 | Scholarship Filter | `Government (Telangana)` filter | Returns `telangana-epass` | Returned 1 item | Passed |
| UT-08 | Scholarship Filter | Trimmed search `  AICTE  ` | Returns both AICTE schemes | Returned 2 items | Passed |
| UT-09 | Input Validation | Assessment valid input with duplicates & whitespace | Deduplicates, trims, removes blank items | Normalized cleanly | Passed |
| UT-10 | Input Validation | Assessment `null`, `[]`, blank strings, empty `workingStyle` | Rejected with `{ ok: false, error }` | Rejected with error | Passed |
| UT-11 | Input Validation | Assessment `studentGoalNote` > 500 chars | Truncated safely to 500 chars | Length = 500 | Passed |
| UT-12 | Chat Validation | >12 turns conversation | Keeps latest 12 turns ending in `user` | Sliced to 12 | Passed |
| UT-13 | Chat Validation | `undefined` body, blank text, or `assistant` last turn | Rejected with `{ ok: false, error }` | Rejected with error | Passed |
| UT-14 | AI Shape Guard | Complete assessment JSON object | Returns validated `AssessmentResult` | Returned typed object | Passed |
| UT-15 | AI Shape Guard | Missing/empty fields or `null` | Returns `null` | Returned `null` | Passed |
| UT-16 | URL Validation | `https://` vs `javascript:` / `data:` / malformed | Allows HTTP/HTTPS, blocks unsafe schemes | Blocked unsafe schemes | Passed |
| UT-17 | Dataset Integrity | 8 Post-10th Pathways (MPC, BiPC, MEC, CEC, HEC, Polytechnic, ITI, Vocational) | Unique IDs, subjects, Telangana notes, HTTPS links | All verified | Passed |
| UT-18 | Dataset Integrity | 8 Career Domains | Unique IDs, exams, skills, HTTPS exam portals | All verified | Passed |
| UT-19 | Dataset Integrity | 16 Colleges (incl. 10+ Telangana institutions) | Unique IDs, official fee notes, HTTPS links | All verified | Passed |
| UT-20 | Dataset Integrity | 8 Scholarships (incl. Telangana ePASS & NSP) | Unique IDs, eligibility summaries, HTTPS portals | All verified | Passed |

### B. Integration, Reliability & Security Tests (18 tests — 18 Passed, 0 Failed)

| ID | Endpoint / Layer | Scenario Tested | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| IT-01 | `GET /api/health` | Service health check | `200` `{ status: 'ok', service: 'CareerPath API' }` | `200 OK` | Passed |
| IT-02 | HTTP Headers | Response headers check | `x-powered-by` removed; `nosniff` & `Referrer-Policy` present | Verified | Passed |
| IT-03 | `GET /api/pathways` | Retrieve verified post-10th pathways | `200` with 8 items & TSBIE/SBTET sourceNote | `200 OK` (8 items) | Passed |
| IT-04 | `GET /api/careers` | Query filtering by `domain` and `q` | Filtered career list | `200 OK` (1 match) | Passed |
| IT-05 | `GET /api/colleges` | Multi-parameter filtering (`state`, `district`, `course`) | Matching Hyderabad Polytechnics only | `200 OK` | Passed |
| IT-06 | `GET /api/scholarships` | Filter `Government (Telangana)` | Returns `telangana-epass` | `200 OK` | Passed |
| IT-07 | `GET /api/*` | Unknown API route `/api/does-not-exist` | JSON `404` error (not SPA HTML fallback) | `404` JSON | Passed |
| IT-08 | `POST /api/assessment` | Valid assessment submission with Gemini mock | `200` structured recommendations & disclaimer | `200 OK` | Passed |
| IT-09 | `POST /api/assessment` | Empty/whitespace fields | `400` validation error without calling AI | `400` | Passed |
| IT-10 | `POST /api/assessment` | Missing server API key | `503` error (no silent fake fallback) | `503` | Passed |
| IT-11 | `POST /api/assessment` | Upstream invalid JSON or incomplete object | `502` error | `502` | Passed |
| IT-12 | `POST /api/assessment` | Upstream `403 API_KEY_INVALID` & `429 RESOURCE_EXHAUSTED` | Mapped cleanly to `502` and `429` JSON | `502` & `429` | Passed |
| IT-13 | `POST /api/chat` | Valid user message | `200` with `reply` & `AI-Generated Guidance` label | `200 OK` | Passed |
| IT-14 | `POST /api/chat` | Empty list or non-user final turn | `400` error | `400` | Passed |
| IT-15 | `POST /api/chat` | Upstream empty text reply | `502` error | `502` | Passed |
| IT-16 | Body Parser Guard | Malformed JSON body `{"messages": [invalid json}` | `400` `{ error: 'Invalid JSON payload.' }` | `400` JSON | Passed |
| IT-17 | Payload Cap | Oversized JSON body >100 KB | `413` `{ error: 'Request payload is too large.' }` | `413` JSON | Passed |
| IT-18 | Rate Limiting | Exceeding per-minute AI request limit | 3rd request blocked with `429` JSON error | `429` | Passed |

### C. Functional & Edge-Case UI Tests (12 tests — 12 Passed, 0 Failed)

| ID | Component | Scenario Tested | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| FT-01 | `App` + `TopNav` | Hero CTAs, Desktop Nav, Mobile Menu Drawer | Switches views cleanly without errors | Passed | Passed |
| FT-02 | `HomeView` | Broken image `error` event on hero photo | Renders styled fallback container without broken frame | Passed | Passed |
| FT-03 | `PathwaysView` | Category tabs (`Diploma`, `ITI & Vocational`, `All`) & table | Updates active details and renders 8-row comparison table | Passed | Passed |
| FT-04 | `CareersView` | Domain filter, zero-result search, `Reset Filters` | Shows empty state then restores all careers | Passed | Passed |
| FT-05 | `CollegesView` | Live fetch + cascading State/District/Course + empty reset | Filters accurately and clears all filters | Passed | Passed |
| FT-06 | `CollegesView` | Network error during initial load + `Retry` click | Shows error alert, then loads colleges on Retry | Passed | Passed |
| FT-07 | `ScholarshipsView` | HTTP 500 error + `Retry` + `Private / Foundation` filter | Recovers on Retry and filters to Vidyadhan | Passed | Passed |
| FT-08 | `AssessmentView` | Empty submit validation + 4th option max-3 selection notice | Displays validation alert & max-3 status message | Passed | Passed |
| FT-09 | `AssessmentView` | Valid AI submission + disclaimer + chatbot handoff | Renders pathways/disclaimer and passes prompt to chatbot | Passed | Passed |
| FT-10 | `AssessmentView` | API 503 error recovery + `Retake Reflection` | Displays error, succeeds on retry, resets form cleanly | Passed | Passed |
| FT-11 | `ChatbotView` | Network failure `Retry`, bold/list formatting, `<script>` XSS test, `New Chat` | Recovers on Retry, renders script string safely as text, clears chat | Passed | Passed |
| FT-12 | `App` End-to-End | Home cards -> Brand reset -> Shortcuts -> Footer -> `Ask AI Guide` | All navigation paths work across full app | Passed | Passed |

---

## 5. Actual Code Coverage Breakdown (`npm run test:coverage`)

| File | % Stmts | % Branch | % Funcs | % Lines |
|---|---|---|---|---|
| **All Files** | **86.24%** | **83.05%** | **82.73%** | **87.54%** |
| `server.ts` | 80.83% | 69.51% | 77.27% | 80.83% |
| `src/utils/filters.ts` | 92.70% | 92.66% | 100.00% | 100.00% |
| `src/data/verifiedData.ts` | 100.00% | 100.00% | 100.00% | 100.00% |
| `src/components/CareersView.tsx` | 100.00% | 100.00% | 100.00% | 100.00% |
| `src/components/CollegesView.tsx` | 95.83% | 85.00% | 94.73% | 97.72% |
| `src/components/PathwaysView.tsx` | 95.23% | 76.92% | 90.90% | 94.73% |
| `src/components/TopNav.tsx` | 94.44% | 83.33% | 90.90% | 94.11% |
| `src/components/ScholarshipsView.tsx` | 90.32% | 83.33% | 81.81% | 90.00% |
| `src/components/ChatbotView.tsx` | 88.23% | 80.85% | 95.23% | 89.06% |
| `src/components/AssessmentView.tsx` | 85.18% | 80.48% | 82.60% | 86.25% |
| `src/components/HomeView.tsx` | 52.94% | 75.00% | 42.85% | 52.94% |
| `src/App.tsx` | 50.00% | 77.27% | 33.33% | 50.00% |

---

## 6. Bugs & Edge Cases Fixed During QA

1. **Missing plain-object body guard in `/api/assessment` and `/api/chat`**: Non-object bodies (`null`, `undefined`, arrays) could trigger a server runtime `TypeError` instead of a clean `400` validation response. Fixed in `src/utils/filters.ts` and `server.ts`.
2. **Whitespace-only array items bypassed validation**: Arrays like `["   "]` passed raw `typeof v === 'string'` checks. Now trimmed, deduplicated, length-capped, and filtered before checking non-empty counts.
3. **Malformed JSON & oversized payloads**: Added explicit Express error-handling middleware returning clean JSON `400` / `413` responses instead of raw HTML error responses.
4. **Unmatched `/api/*` routes falling through to SPA HTML**: Added an explicit `/api` 404 JSON middleware before Vite/static serving.
5. **Upstream AI incomplete/malformed JSON handling**: Added `validateAssessmentResponseShape` to guarantee expected pathway and career arrays before returning `200 OK`.
6. **Missing Retry recovery in `CollegesView`, `ScholarshipsView`, and `ChatbotView`**: Added explicit **Retry** buttons when network/API calls fail so students can recover without refreshing the page.
7. **Silent max-3 click ignore in `AssessmentView`**: Added clear status feedback (`role="status"`) when a student clicks a 4th option in a 3-choice section.
8. **DOM scroll methods in non-browser environments**: Guarded `window.scrollTo` and `scrollIntoView` in `App.tsx`, `TopNav.tsx`, and `ChatbotView.tsx`.
