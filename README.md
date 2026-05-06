# PowerTranz SDK

TypeScript SDK for the [PowerTranz](https://developer.powertranz.com/) payment gateway API.

Supports **FPI** (Full Page Integration), **SPI** (Simple Payment Integration), **3D Secure 2**, **Kount fraud check**, **card tokenization**, and **recurring payments**.

## Installation

This open source package is hosted on GitHub Packages. Configure npm to authenticate to the `@rediadastra` scope by creating `.npmrc` in your consuming project:

```
@rediadastra:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_AUTH_TOKEN}
```

Set `NPM_AUTH_TOKEN` to a GitHub PAT with `read:packages` scope:

```bash
export NPM_AUTH_TOKEN=<your-pat>
npm install @rediadastra/powertranz-sdk
```

For CI, set `NPM_AUTH_TOKEN` as a repository secret.

## Quick Start

```typescript
import { PowerTranz, generateTransactionId, CurrencyCode, isApproved } from '@rediadastra/powertranz-sdk';

const gateway = new PowerTranz({
  powerTranzId: 'your-merchant-id',
  powerTranzPassword: 'your-merchant-password',
  environment: 'sandbox', // or 'production'
});

// Simple sale (auth + capture)
const result = await gateway.financial.sale({
  CurrencyCode: CurrencyCode.USD,
  TotalAmount: 25.00,
  TransactionIdentifier: generateTransactionId(),
  ThreeDSecure: false,
  Source: {
    CardPan: '5115010000000001',
    CardExpiration: '2512',
    CardholderName: 'John Doe',
    CardCvv: '123',
  },
});

if (isApproved(result)) {
  console.log('Payment approved!', result.AuthorizationCode);
} else {
  console.log('Declined:', result.IsoResponseCode, result.ResponseMessage);
}
```

## API Reference

### `PowerTranz(config)`

| Property | Type | Description |
|---|---|---|
| `powerTranzId` | `string` | Merchant ID (sent as `PowerTranz-PowerTranzId` header) |
| `powerTranzPassword` | `string` | Merchant password (sent as `PowerTranz-PowerTranzPassword` header) |
| `environment` | `'sandbox' \| 'production'` | Defaults to `'sandbox'` |
| `baseUrl` | `string?` | Override the API base URL |
| `timeout` | `number?` | Request timeout in ms (default: 30000) |

### Financial Endpoints — `gateway.financial`

| Method | Endpoint | Description |
|---|---|---|
| `sale(req)` | `POST /Sale` | Auth + capture in one step |
| `authorize(req)` | `POST /Auth` | Hold funds (capture later) |
| `capture(req)` | `POST /Capture` | Capture a prior auth |
| `refund(req)` | `POST /Refund` | Refund a settled transaction |
| `void(req)` | `POST /Void` | Void before settlement |
| `lookup(id)` | `GET /Transactions/{id}` | Look up a transaction |

### SPI Endpoints — `gateway.spi`

| Method | Endpoint | Description |
|---|---|---|
| `auth(req)` | `POST /spi/Auth` | Start SPI auth flow (3DS + optional HPP) |
| `sale(req)` | `POST /spi/Sale` | Start SPI sale flow |
| `riskMgmt(req)` | `POST /spi/RiskMgmt` | Non-financial: 3DS, fraud check, tokenize |
| `payment(token)` | `POST /spi/Payment` | Complete payment with SPI token |

### Risk Management — `gateway.risk`

| Method | Endpoint | Description |
|---|---|---|
| `execute(req)` | `POST /RiskMgmt` | FPI: 3DS auth, fraud check, tokenization |
| `authenticate3DS(req)` | `POST /3DS2/Authenticate` | Direct 3DS2 authentication |
| `completePayment(token)` | `POST /Payment` | Complete FPI payment after 3DS |

## Common Flows

### Auth → Capture (Two-step)

```typescript
// 1. Authorize
const auth = await gateway.financial.authorize({
  CurrencyCode: '840',
  TotalAmount: 100.00,
  TransactionIdentifier: generateTransactionId(),
  ThreeDSecure: false,
  Source: { CardPan: '5115010000000001', CardExpiration: '2512', CardholderName: 'Jane Doe' },
});

// 2. Capture (can be partial)
const capture = await gateway.financial.capture({
  TransactionIdentifier: auth.TransactionIdentifier!,
  TotalAmount: 100.00,
});
```

### SPI 3DS Flow

```typescript
import { requiresRedirect } from '@rediadastra/powertranz-sdk';

// 1. Initiate
const init = await gateway.spi.sale({
  CurrencyCode: '840',
  TotalAmount: 50.00,
  TransactionIdentifier: generateTransactionId(),
  ThreeDSecure: true,
  Source: { CardPan: '4000000000002503', CardExpiration: '2512', CardholderName: 'Test' },
  ExtendedData: {
    MerchantResponseUrl: 'https://your-site.com/callback',
    ThreeDSecure: { ChallengeIndicator: '01', ChallengeWindowSize: 4 },
  },
});

// 2. If redirect required, serve init.RedirectData to browser
if (requiresRedirect(init)) {
  // Send init.RedirectData HTML to cardholder's browser
}

// 3. After callback, complete with SPI token
const result = await gateway.spi.payment(init.SpiToken!);
```

### Tokenize a Card

```typescript
const tokenResult = await gateway.risk.execute({
  CurrencyCode: '840',
  TotalAmount: 0,
  TransactionIdentifier: generateTransactionId(),
  ThreeDSecure: false,
  Tokenize: true,
  Source: { CardPan: '5115010000000001', CardExpiration: '2512', CardholderName: 'John Doe' },
});

// Use tokenResult.PanToken for future transactions
const sale = await gateway.financial.sale({
  CurrencyCode: '840',
  TotalAmount: 15.00,
  TransactionIdentifier: generateTransactionId(),
  ThreeDSecure: false,
  Source: { Token: tokenResult.PanToken!, CardExpiration: '2512', CardholderName: 'John Doe', CardPan: '' },
});
```

## Helpers

| Function | Description |
|---|---|
| `generateTransactionId()` | Generate a UUID v4 for `TransactionIdentifier` |
| `isApproved(response)` | Check if `Approved === true && IsoResponseCode === '00'` |
| `requiresRedirect(response)` | Check if `RedirectData` is present (3DS challenge) |
| `describeIsoResponseCode(code)` | Human-readable ISO 8583 response description |
| `formatDate(date)` | Format `Date` → `"YYYYMMDD"` |
| `formatExpiration(date)` | Format `Date` → `"YYMM"` |

## Constants

| Constant | Description |
|---|---|
| `CurrencyCode` | ISO 4217 numeric codes (`USD`, `BMD`, `JMD`, `TTD`, `EUR`, etc.) |
| `TestCards` | Pre-configured test cards (`VISA_CHALLENGE`, `VISA_FRICTIONLESS`, `MASTERCARD`, `MASTERCARD_DECLINE`) |

## Development

```bash
npm run build        # Build with tsup
npm run test         # Run vitest
npm run test:watch   # Watch mode
npm run typecheck    # TypeScript type-check
```

## Examples

```bash
POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/sale.ts
POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/spi-3ds.ts
POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/auth-capture.ts
POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/tokenize.ts
```

## License

MIT © [RediAdAstra](https://github.com/RediAdAstra)

