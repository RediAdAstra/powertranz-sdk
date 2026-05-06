// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — Helpers & Utilities
// ─────────────────────────────────────────────────────────────────────────────

import { randomUUID } from 'node:crypto';

/**
 * Generate a new v4 UUID for `TransactionIdentifier`.
 * Each transaction must have a unique identifier.
 */
export function generateTransactionId(): string {
  return randomUUID();
}

/**
 * Format a Date to PowerTranz date string "YYYYMMDD".
 */
export function formatDate(date: Date): string {
  const y = date.getFullYear().toString();
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const d = date.getDate().toString().padStart(2, '0');
  return `${y}${m}${d}`;
}

/**
 * Format card expiration from Date to "YYMM" format.
 */
export function formatExpiration(date: Date): string {
  const y = (date.getFullYear() % 100).toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  return `${y}${m}`;
}

/**
 * Check whether a transaction response indicates approval.
 */
export function isApproved(response: { Approved?: boolean; IsoResponseCode?: string | null }): boolean {
  return response.Approved === true && response.IsoResponseCode === '00';
}

/**
 * Check if the response requires a 3DS redirect (challenge flow).
 */
export function requiresRedirect(response: { RedirectData?: string | null }): boolean {
  return typeof response.RedirectData === 'string' && response.RedirectData.length > 0;
}

/**
 * Parse ISO 8583 response codes into human-readable descriptions.
 */
export function describeIsoResponseCode(code: string | null | undefined): string {
  if (!code) return 'Unknown';
  const descriptions: Record<string, string> = {
    '00': 'Approved',
    '01': 'Refer to card issuer',
    '02': 'Refer to card issuer, special condition',
    '03': 'Invalid merchant',
    '04': 'Pick up card',
    '05': 'Do not honor',
    '06': 'Error',
    '07': 'Pick up card, special condition',
    '08': 'Honor with identification',
    '10': 'Partial approval',
    '12': 'Invalid transaction',
    '13': 'Invalid amount',
    '14': 'Invalid card number',
    '19': 'Re-enter transaction',
    '25': 'Unable to locate record',
    '28': 'File is temporarily unavailable',
    '30': 'Format error',
    '41': 'Lost card, pick up',
    '43': 'Stolen card, pick up',
    '51': 'Insufficient funds',
    '54': 'Expired card',
    '55': 'Incorrect PIN',
    '57': 'Transaction not permitted to cardholder',
    '58': 'Transaction not permitted on terminal',
    '61': 'Exceeds withdrawal amount limit',
    '62': 'Restricted card',
    '63': 'Security violation',
    '65': 'Exceeds withdrawal frequency limit',
    '75': 'Allowable PIN tries exceeded',
    '76': 'Reserved for private use / unable to locate previous message',
    '77': 'Inconsistent data with original message',
    '78': 'No account',
    '80': 'Invalid date',
    '85': 'No reason to decline (for AVS/CVV check)',
    '86': 'Cannot verify PIN',
    '91': 'Issuer unavailable',
    '92': 'Unable to route',
    '93': 'Cannot complete / violation of law',
    '94': 'Duplicate transmission',
    '96': 'System malfunction',
    SP: 'Soft decline - SCA required',
  };
  return descriptions[code] ?? `Unknown code: ${code}`;
}

/**
 * Common currency codes for PowerTranz (ISO 4217 numeric).
 */
export const CurrencyCode = {
  USD: '840',
  EUR: '978',
  GBP: '826',
  CAD: '124',
  BMD: '060',
  BBD: '052',
  JMD: '388',
  TTD: '780',
  XCD: '951',
  BZD: '084',
  GYD: '328',
  KYD: '136',
  ANG: '532',
  AWG: '533',
  SRD: '968',
  HTG: '332',
  BSD: '044',
} as const;

/**
 * Test card numbers from the PowerTranz documentation.
 */
export const TestCards = {
  /** Visa test card — 3DS challenge flow */
  VISA_CHALLENGE: {
    CardPan: '4000000000002503',
    CardExpiration: '2512',
    CardholderName: 'Test Cardholder',
    CardCvv: '123',
  },
  /** Visa test card — 3DS frictionless flow */
  VISA_FRICTIONLESS: {
    CardPan: '4000000000002701',
    CardExpiration: '2512',
    CardholderName: 'Test Cardholder',
    CardCvv: '123',
  },
  /** Mastercard test card */
  MASTERCARD: {
    CardPan: '5115010000000001',
    CardExpiration: '2512',
    CardholderName: 'Test Cardholder',
    CardCvv: '123',
  },
  /** Mastercard — will be declined */
  MASTERCARD_DECLINE: {
    CardPan: '5115010000000002',
    CardExpiration: '2512',
    CardholderName: 'Test Cardholder',
    CardCvv: '123',
  },
} as const;
