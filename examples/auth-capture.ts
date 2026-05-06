// ─────────────────────────────────────────────────────────────────────────────
// Example: Auth → Capture → Refund (Two-step payment flow)
// ─────────────────────────────────────────────────────────────────────────────
//
// Usage:
//   POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/auth-capture.ts
//
// Demonstrates:
//   1. Authorize (hold funds)
//   2. Capture (settle the auth)
//   3. Partial refund
// ─────────────────────────────────────────────────────────────────────────────

import {
  PowerTranz,
  generateTransactionId,
  isApproved,
  describeIsoResponseCode,
  CurrencyCode,
  TestCards,
} from '../src/index.js';

async function main() {
  const gateway = new PowerTranz({
    powerTranzId: process.env.POWERTRANZ_ID ?? 'your-merchant-id',
    powerTranzPassword: process.env.POWERTRANZ_PASSWORD ?? 'your-password',
    environment: 'sandbox',
  });

  console.log('═══ Auth → Capture → Refund Flow ═══\n');

  // ── Step 1: Authorize ─────────────────────────────────────────────────────
  const authId = generateTransactionId();
  console.log(`Step 1: Authorizing $100.00 (ID: ${authId})...`);

  const authResult = await gateway.financial.authorize({
    CurrencyCode: CurrencyCode.USD,
    TotalAmount: 100.0,
    TransactionIdentifier: authId,
    ThreeDSecure: false,
    Source: { ...TestCards.MASTERCARD },
    BillingAddress: {
      City: 'Boston',
      CountryCode: '840',
      EmailAddress: 'john@example.com',
      FirstName: 'John',
      LastName: 'Smith',
      Line1: '1200 Whitewall Blvd',
      PostalCode: '02101',
      State: 'MA',
    },
  });

  console.log(`  Approved: ${authResult.Approved} (${describeIsoResponseCode(authResult.IsoResponseCode)})`);

  if (!isApproved(authResult)) {
    console.log('Auth failed — aborting.');
    return;
  }

  // ── Step 2: Capture ───────────────────────────────────────────────────────
  console.log(`\nStep 2: Capturing $100.00...`);

  const captureResult = await gateway.financial.capture({
    TransactionIdentifier: authResult.TransactionIdentifier!,
    TotalAmount: 100.0,
  });

  console.log(`  Approved: ${captureResult.Approved} (${describeIsoResponseCode(captureResult.IsoResponseCode)})`);

  if (!isApproved(captureResult)) {
    console.log('Capture failed.');
    return;
  }

  // ── Step 3: Partial Refund ────────────────────────────────────────────────
  console.log(`\nStep 3: Refunding $25.00...`);

  const refundResult = await gateway.financial.refund({
    TransactionIdentifier: captureResult.TransactionIdentifier!,
    TotalAmount: 25.0,
    Refund: true,
  });

  console.log(`  Approved: ${refundResult.Approved} (${describeIsoResponseCode(refundResult.IsoResponseCode)})`);

  if (isApproved(refundResult)) {
    console.log('\n✓ Full flow completed: Auth → Capture → Partial Refund');
  }
}

main().catch(console.error);
