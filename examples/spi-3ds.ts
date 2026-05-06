// ─────────────────────────────────────────────────────────────────────────────
// Example: SPI 3DS Authentication + Payment Flow
// ─────────────────────────────────────────────────────────────────────────────
//
// Usage:
//   POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/spi-3ds.ts
//
// Demonstrates the full SPI 3DS flow:
//   1. POST /spi/Sale → get RedirectData (3DS challenge form)
//   2. Redirect cardholder → 3DS ACS → merchant callback URL
//   3. POST /spi/Payment with SpiToken → finalize
// ─────────────────────────────────────────────────────────────────────────────

import {
  PowerTranz,
  generateTransactionId,
  isApproved,
  requiresRedirect,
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

  const transactionId = generateTransactionId();
  console.log('═══ SPI 3DS Sale Flow ═══\n');

  // ── Step 1: Initiate SPI Sale with 3DS ────────────────────────────────────
  console.log('Step 1: Initiating SPI Sale with 3DS...');
  const initResult = await gateway.spi.sale({
    CurrencyCode: CurrencyCode.USD,
    TotalAmount: 25.00,
    TransactionIdentifier: transactionId,
    ThreeDSecure: true,
    FraudCheck: false,
    OrderIdentifier: `SPI-${Date.now()}`,
    Source: {
      ...TestCards.VISA_CHALLENGE,
    },
    BillingAddress: {
      City: 'Hamilton',
      CountryCode: CurrencyCode.BMD,
      EmailAddress: 'test@example.com',
      FirstName: 'Jane',
      LastName: 'Doe',
      Line1: '456 Reid Street',
      PostalCode: 'HM11',
      State: 'HM',
      PhoneNumber: '14415551234',
    },
    ExtendedData: {
      MerchantResponseUrl: 'https://your-site.com/payment/callback',
      ThreeDSecure: {
        ChallengeIndicator: '01',
        ChallengeWindowSize: 4,
      },
    },
  });

  console.log(`  SPI Token:     ${initResult.SpiToken ?? 'N/A'}`);
  console.log(`  Redirect:      ${requiresRedirect(initResult) ? 'YES — 3DS challenge required' : 'NO — frictionless'}`);

  // ── Step 2: Handle 3DS redirect ───────────────────────────────────────────
  if (requiresRedirect(initResult)) {
    console.log('\nStep 2: 3DS redirect required.');
    console.log('  In a real integration, you would:');
    console.log('    1. Return the RedirectData HTML to the browser');
    console.log('    2. The cardholder completes 3DS authentication');
    console.log('    3. PowerTranz redirects to your MerchantResponseUrl');
    console.log('    4. Extract the SPI token from the redirect');
    console.log(`\n  RedirectData preview: ${initResult.RedirectData?.substring(0, 100)}...`);
  }

  // ── Step 3: Complete payment (with the SPI token) ─────────────────────────
  if (initResult.SpiToken) {
    console.log('\nStep 3: Completing payment with SPI token...');
    const paymentResult = await gateway.spi.payment(initResult.SpiToken);

    console.log('\n─── Payment Result ───');
    console.log(`  Approved:       ${paymentResult.Approved}`);
    console.log(`  ISO Response:   ${paymentResult.IsoResponseCode} — ${describeIsoResponseCode(paymentResult.IsoResponseCode)}`);
    console.log(`  Authorization:  ${paymentResult.AuthorizationCode}`);
    console.log(`  Transaction ID: ${paymentResult.TransactionIdentifier}`);
    console.log(`  PAN Token:      ${paymentResult.PanToken ?? 'N/A'}`);

    if (isApproved(paymentResult)) {
      console.log('\n✓ SPI 3DS payment completed successfully!');
    } else {
      console.log(`\n✗ Payment declined: ${paymentResult.ResponseMessage}`);
    }
  } else {
    console.log('\nNote: No SpiToken returned — check initiation response for errors.');
    if (initResult.Errors?.length) {
      for (const err of initResult.Errors) {
        console.log(`  Error [${err.Code}]: ${err.Message}`);
      }
    }
  }
}

main().catch(console.error);
