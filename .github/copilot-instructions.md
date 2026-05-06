## Project Overview

TypeScript SDK wrapping the [PowerTranz](https://developer.powertranz.com/) payment gateway REST API. Supports FPI (Full Page Integration), SPI (Simple Payment Integration), 3DS2, Kount fraud check, card tokenization, and recurring payments. Zero runtime dependencies — uses native `fetch`.

## Architecture

- **`src/client.ts`** — `HttpClient` class: the sole HTTP layer. All API calls go through `post<T>()` / `get<T>()`. Auth is via custom headers (`PowerTranz-PowerTranzId`, `PowerTranz-PowerTranzPassword`), not Bearer tokens. The API also supports an optional `PowerTranz-GatewayKey` header — this is **not yet implemented** in the SDK.
- **`src/endpoints/{financial,spi,risk}.ts`** — Thin endpoint classes that receive an `HttpClient` instance and delegate to it. Each method maps 1:1 to a PowerTranz REST endpoint. No business logic lives here.
- **`src/index.ts`** — `PowerTranz` facade class composes `HttpClient` + all endpoint classes. This is the public entry point. Everything is re-exported from here.
- **`src/types.ts`** — All request/response interfaces derived from the PowerTranz OpenAPI spec. Uses `PascalCase` field names matching the API exactly (e.g. `TransactionIdentifier`, `IsoResponseCode`).
- **`src/errors.ts`** — Error hierarchy: `PowerTranzSdkError` → `PowerTranzHttpError` (non-2xx), `PowerTranzApiError` (API-level errors), `PowerTranzValidationError` (pre-request).
- **`src/helpers.ts`** — Pure utility functions (`isApproved`, `requiresRedirect`, `generateTransactionId`, `CurrencyCode` constants, `TestCards`).

## Commands

```
npm run build        # tsup → ESM + CJS + .d.ts in dist/
npm test             # vitest run (all tests in tests/)
npm run test:watch   # vitest watch mode
npm run typecheck    # tsc --noEmit
```

Run examples against sandbox (requires real credentials):
```
POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/sale.ts
```

## Conventions

- **Imports use `.js` extensions** — e.g. `import { HttpClient } from './client.js'`. This is required for ESM compatibility. Always include `.js` in relative imports within `src/`.
- **API field names are PascalCase** — match the PowerTranz API exactly. Do NOT convert to camelCase. Example: `TransactionIdentifier`, `CurrencyCode`, `TotalAmount`, `CardPan`.
- **Dual package output** — tsup builds both ESM (`dist/index.js`) and CJS (`dist/index.cjs`) from single entry `src/index.ts`. Never add multiple entry points without updating `tsup.config.ts` and `package.json` exports map.
- **No runtime dependencies** — the SDK relies solely on Node.js built-ins (`fetch`, `crypto.randomUUID`, `AbortController`). Keep it that way.
- **Type-only imports** — use `import type { ... }` when importing interfaces/types that aren't used as values (enforced by `isolatedModules`).

## Testing Patterns

Tests use **vitest** with globally mocked `fetch` — no real HTTP calls. Follow the pattern in `tests/gateway.test.ts`:

```typescript
const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

// Helper to create mock responses:
function mockJsonResponse(data: unknown, status = 200) {
  return { ok: status >= 200 && status < 300, status, text: () => Promise.resolve(JSON.stringify(data)) };
}

// In each test:
mockFetch.mockResolvedValueOnce(mockJsonResponse({ Approved: true, IsoResponseCode: '00' }));
const result = await gateway.financial.sale(request);
```

- Call `vi.clearAllMocks()` in `beforeEach`, create a fresh `PowerTranz` instance per test.
- Assert both the result AND the outgoing `fetch` call (URL, method, headers, body) to verify correct API mapping.
- Test files live in `tests/` and are named `*.test.ts`.

## Adding a New Endpoint

1. Add request/response types to `src/types.ts` (PascalCase, matching API docs).
2. Add method to the appropriate endpoint class (`financial.ts`, `spi.ts`, or `risk.ts`) — it should be a one-liner delegating to `this.http.post<T>()` or `this.http.get<T>()`.
3. Re-export if adding a new endpoint class (update `src/endpoints/index.ts` and `src/index.ts`).
4. Add tests in `tests/gateway.test.ts` following the mock-fetch pattern.
5. Run `npm run typecheck && npm test` to validate.

## Key Domain Concepts

- **FPI vs SPI**: FPI sends card data directly from server and gives full control over 3DS redirects. SPI orchestrates all 3DS redirects/fingerprinting automatically via injected HTML — use SPI for Kount fraud check and HPP integration. Non-3DS without HPP/Kount should use FPI.
- **3DS flow (SPI)**: Call `spi.sale()` or `spi.auth()` → expect `IsoResponseCode: 'SP4'` → check `requiresRedirect(response)` → inject `RedirectData` HTML into cardholder browser → after callback to `MerchantResponseUrl`, check `IsoResponseCode: '3D0'` or `'3D1'` → complete with `spi.payment(spiToken)`.
- **3DS flow (FPI)**: Call `financial.authorize()` or `risk.execute()` → expect `IsoResponseCode: '3D5'` or `'3D1'` → call `risk.authenticate3DS()` → if challenge (`IsoResponseCode: '3D6'`), redirect cardholder → after callback expect `'3D0'` → analyze `RiskManagement.ThreeDSecure` (AuthenticationStatus, Cavv, ECI) → complete with `risk.completePayment(spiToken)`.
- **`TransactionIdentifier`**: Every transaction needs a unique UUID — use `generateTransactionId()`.
- **`isApproved(response)`**: Checks both `Approved === true` AND `IsoResponseCode === '00'`. Always use this helper instead of checking fields individually.
- **Currency codes are ISO 4217 numeric strings** (e.g. `'840'` for USD), not alphabetic. Use the `CurrencyCode` constant map.

## IsoResponseCode Reference

These intermediate codes appear during multi-step flows — they are NOT errors:
- `SP4` — SPI redirect pending (expected initial SPI response)
- `3D0` — 3DS authentication complete (frictionless or post-challenge)
- `3D1` — 3DS not supported for this card (non-secure, proceed with caution)
- `3D5` — FPI 3DS fingerprint/device data collection required
- `3D6` — FPI 3DS challenge required (redirect cardholder to ACS)
- `HP0` — HPP (Hosted Payment Page) complete
- `TK0` — Tokenization complete (`PanToken` available in response)
- `00` — Approved (final financial authorization)

## Liability Shift Reference

After 3DS authentication, check `RiskManagement.ThreeDSecure` fields to determine if liability shifts to the issuer:

| Card Network | ECI | CAVV | 3DS Status | Liability Shift |
|---|---|---|---|---|
| Visa/AMEX | `05` | Present | `Y` | Yes |
| Visa/AMEX | `06` | Present | `A` | Yes |
| Visa/AMEX | `07` | Not present | `N`/`U`/`R` | No |
| Mastercard | `02` | Present | `Y` | Yes |
| Mastercard | `01` | Present | `A` | Yes |
| Mastercard | `00` | Not present | `N`/`U`/`R` | No |

Liability shift applies only for certain MCC codes. Visa merchants in "Fraud Monitoring Program" may still be liable.

## Tokenization

Tokenize via `risk.execute({ Tokenize: true, TotalAmount: 0, ... })` — response has `IsoResponseCode: 'TK0'` and `PanToken`. Note: `Approved` is `false` for tokenize-only (non-financial). Use the `PanToken` in subsequent payments via `Source.Token`. Tokens must be refreshed when the card expires. Can combine tokenization with 3DS in a single request by setting both `Tokenize: true` and `ThreeDSecure: true`.

## Recurring Payments

Two models exist:
- **Merchant-managed**: Merchant sends each payment. Set `RecurringInitial: true` on first transaction (can be 3DS-authenticated). Subsequent transactions use `Recurring: true` with `ThreeDSecure: false` and a stored `PanToken` via FPI `/Sale`.
- **PowerTranz-managed**: Include `Recurring` object (`Managed: true`, `StartDate`, `ExpiryDate`, `Frequency`) + `RecurringInitial: true`. Use `/Sale` if `StartDate` is today, `/Auth` if future (then void to release hold). Requires a webhook URL configured by PowerTranz support. Notifications use `RecurrenceNotification` type with response codes: `R0` (success), `R1` (setup only), `R4` (last cycle), `RD0`/`RD1`/`RD2`/`RD3` (declined variants), `R5` (cancelled).

## Kount Fraud Check

Kount configuration (rules, rulesets, Persona Score vs Omniscore thresholds) is managed entirely in the **Kount portal** — not via this SDK. The SDK's role is limited to setting `FraudCheck: true` in requests and reading `RiskManagement.FraudCheck` fields (`FcResponseCode`, `FcScore`, `ResponseCode: 'FC0'`) in responses. If `FcResponseCode` is `D` (decline), the 3DS process will not complete and payment completion is blocked.

## Docs Reference

Scraped PowerTranz developer documentation lives in `docs/` — use `docs/scraped_data.md` as the primary reference for API behavior, response code tables, test card numbers, and integration flow details. The `docs/api_reference_data.json` contains the OpenAPI-derived endpoint specs. See `docs/scraped_data.md` § "Test Cards and Cases" for the full test card matrix (approve/decline scenarios, 3DS challenge vs frictionless, fingerprinting). Password for 3DS challenge test windows is `3ds2`.
