// ─────────────────────────────────────────────────────────────────────────────
// Example: Simple Sale (FPI direct card-not-present)
// ─────────────────────────────────────────────────────────────────────────────
//
// Usage:
//   POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/sale.ts
//
// This example demonstrates a direct sale (auth + capture) without 3DS.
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

  // 1. Check gateway health
  console.log('Checking gateway health...');
  const alive = await gateway.isAlive();
  console.log(`Gateway alive: ${alive}\n`);

  // 2. Run a sale
  const transactionId = generateTransactionId();
  console.log(`Running sale with TransactionIdentifier: ${transactionId}`);

  const result = await gateway.financial.sale({
    CurrencyCode: CurrencyCode.USD,
    TotalAmount: 1.05,
    TransactionIdentifier: transactionId,
    ThreeDSecure: false,
    FraudCheck: false,
    OrderIdentifier: `ORDER-${Date.now()}`,
    Source: {
      ...TestCards.MASTERCARD,
    },
    BillingAddress: {
      City: 'Hamilton',
      CountryCode: CurrencyCode.BMD,
      EmailAddress: 'test@example.com',
      FirstName: 'John',
      LastName: 'Doe',
      Line1: '123 Front Street',
      PostalCode: 'HM12',
      State: 'HM',
    },
  });

  // 3. Interpret the result
  console.log('\n─── Sale Result ───');
  console.log(`  Approved:          ${result.Approved}`);
  console.log(`  ISO Response:      ${result.IsoResponseCode} — ${describeIsoResponseCode(result.IsoResponseCode)}`);
  console.log(`  Authorization:     ${result.AuthorizationCode}`);
  console.log(`  Transaction ID:    ${result.TransactionIdentifier}`);
  console.log(`  Card Brand:        ${result.CardBrand}`);
  console.log(`  Card Suffix:       ${result.CardSuffix}`);
  console.log(`  Amount:            ${result.TotalAmount}`);
  console.log(`  PAN Token:         ${result.PanToken ?? 'N/A'}`);

  if (isApproved(result)) {
    console.log('\n✓ Sale approved successfully!');
  } else {
    console.log(`\n✗ Sale declined: ${result.ResponseMessage}`);
    if (result.Errors?.length) {
      for (const err of result.Errors) {
        console.log(`  Error [${err.Code}]: ${err.Message}`);
      }
    }
  }
}

main().catch(console.error);
