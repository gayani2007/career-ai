# Security Summary

**Reviewed Files**: 14
**Issues Resolved**: 4

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Missing Body Type Validation | `server.ts` / `src/utils/filters.ts` | 152 / 90 | `POST /api/assessment` and `POST /api/chat` assumed `req.body` was always a non-null plain object and accepted whitespace-only strings inside arrays. | Medium | Fixed | Added `validateAssessmentInput` and `validateChatInput` to verify plain object bodies, strip whitespace, deduplicate arrays, and enforce field length caps. |
| Malformed JSON & Unmatched API Routes | `server.ts` | 100, 345 | Invalid JSON payloads triggered Express HTML error output, and unknown `/api/*` paths fell through to the SPA HTML handler. | Medium | Fixed | Added a JSON parse/size error handler (`400`/`413`) and an explicit `/api` `404` JSON handler before the Vite/static fallback. |
| Unbounded AI Endpoint Requests | `server.ts` | 73, 151, 294 | AI-backed routes (`/api/assessment`, `/api/chat`) had no per-client request rate limit or payload size cap. | Medium | Fixed | Enforced a `100kb` JSON body limit and added per-IP sliding-window rate limiting returning `429` JSON when exceeded. |
| Unvalidated Upstream AI JSON Shape | `server.ts` / `src/utils/filters.ts` | 269 / 172 | `JSON.parse` on AI responses did not verify required nested array fields before sending to the client. | Low | Fixed | Added `validateAssessmentResponseShape` and safe `JSON.parse` error handling returning clean `502` responses on incomplete upstream output. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| API Keys & Secrets | `server.ts` | `GEMINI_API_KEY` is read strictly on the server via `process.env` and never bundled into client code or returned in responses. |
| Safe Text Rendering | `src/components/ChatbotView.tsx` | AI replies are parsed into React text elements without `innerHTML` or `dangerouslySetInnerHTML`, neutralizing embedded `<script>` strings. |
| External Portal Links | `src/data/verifiedData.ts`, `src/utils/filters.ts` | All official links use `https://` portals verified by `isSafeExternalUrl`, opened with `rel="noopener noreferrer"`. |
| HTTP Response Headers | `server.ts` | `x-powered-by` is disabled and `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin` are set on responses. |
| Dependency Security | `bun.lock` | `bun audit` verified 0 known vulnerabilities across 261 audited packages. |

---

## PoC Verification

### 1. Malformed JSON, Non-Object Body & Whitespace Input Validation
| Field | Value |
|---|---|
| Issue Type | Missing Input & Payload Validation |
| Impact | Medium |
| Affected File | `server.ts:100` & `src/utils/filters.ts:90` |
| Test Scenario | `POST /api/chat` with malformed JSON `'{"messages": [invalid json}'` and `POST /api/assessment` with `{ interests: ["   "], favoriteSubjects: [], strengths: ["Logic"], workingStyle: "" }` |

#### How It Was Fixed
Added Express JSON syntax error middleware plus strict plain-object validation (`validateAssessmentInput` / `validateChatInput`) that trims strings, discards blank entries, and returns structured `400` JSON errors before any AI call is reached.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Request arrives at `POST /api/chat` or `POST /api/assessment` | Enters Express middleware |
| 2 | Syntax error caught by JSON error handler (`server.ts:101`) or blank array rejected by `validateAssessmentInput` (`src/utils/filters.ts:111`) | Validation rejects payload before `resolveAi()` |
| 3 | Client receives `{ error: "..." }` with HTTP `400` | **Handled Safely** |

#### Conclusion
**Fix Verified** — Verified in `tests/integration/api.test.ts` (`IT-09`, `IT-16`, `IT-17`), confirming malformed JSON, oversized payloads, and blank inputs are safely rejected with `400`/`413` JSON responses.

### 2. Untrusted Script Rendering in AI Chatbot Responses
| Field | Value |
|---|---|
| Issue Type | Safe Text Rendering |
| Impact | High (if unsafe HTML were used) |
| Affected File | `src/components/ChatbotView.tsx:16` |
| Test Scenario | Assistant message containing `Ignore <script>alert(1)</script>` rendered in `ChatbotView` |

#### How It Was Fixed
`FormattedText` and `renderBoldInline` split text into standard React `<p>`, `<ul>`, `<li>`, `<strong>`, and `<span>` nodes so React automatically escapes all HTML characters.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | API reply containing `<script>alert(1)</script>` enters `FormattedText` | Split into text lines |
| 2 | Rendered via JSX text interpolation inside `<li>` (`ChatbotView.tsx:26`) | Escaped as literal text |
| 3 | DOM inspected via `container.querySelector('script')` | `null` (no executable script node) |

#### Conclusion
**Fix Verified** — Verified in `tests/functional/components.test.tsx` (`FT-11`), confirming embedded script markup renders harmlessly as plain text.
