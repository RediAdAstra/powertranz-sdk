// ─────────────────────────────────────────────────────────────────────────────
// Example: Card Tokenization via RiskMgmt
// ─────────────────────────────────────────────────────────────────────────────
//
// Usage:
//   POWERTRANZ_ID=xxx POWERTRANZ_PASSWORD=yyy npx tsx examples/tokenize.ts
//
// Demonstrates tokenizing a card PAN for secure storage and reuse.
// ─────────────────────────────────────────────────────────────────────────────

import {
  PowerTranz,
  generateTransactionId,
  CurrencyCode,
  TestCards,
} from '../src/index.js';

async function main() {
  const gateway = new PowerTranz({
    powerTranzId: process.env.POWERTRANZ_ID ?? 'your-merchant-id',
    powerTranzPassword: process.env.POWERTRANZ_PASSWORD ?? 'your-password',
    environment: 'sandbox',
  });

  console.log('═══ Card Tokenization ═══\n');

  // ── Tokenize via /RiskMgmt ────────────────────────────────────────────────
  const txnId = generateTransactionId();
  console.log('Tokenizing card...');

  const result = await gateway.risk.execute({
    CurrencyCode: CurrencyCode.USD,
    TotalAmount: 0,
    TransactionIdentifier: txnId,
    ThreeDSecure: false,
    Tokenize: true,
    Source: {
      CardPan: TestCards.MASTERCARD.CardPan,
      CardExpiration: TestCards.MASTERCARD.CardExpiration,
      CardholderName: TestCards.MASTERCARD.CardholderName,
      CardCvv: TestCards.MASTERCARD.CardCvv,
    },
  });

  console.log(`  PAN Token: ${result.PanToken ?? 'N/A'}`);
  console.log(`  Approved:  ${result.Approved}`);

  if (result.PanToken) {
    console.log('\n─── Using Token for a Sale ───');
    const saleId = generateTransactionId();

    const saleResult = await gateway.financial.sale({
      CurrencyCode: CurrencyCode.USD,
      TotalAmount: 15.0,
      TransactionIdentifier: saleId,
      ThreeDSecure: false,
      Source: {
        Token: result.PanToken,
        CardExpiration: TestCards.MASTERCARD.CardExpiration,
        CardholderName: TestCards.MASTERCARD.CardholderName,
        CardPan: '', // not needed when using token
      },
    });

    console.log(`  Sale Approved: ${saleResult.Approved}`);
    console.log(`  ISO Response:  ${saleResult.IsoResponseCode}`);
  }
}

main().catch(console.error);
