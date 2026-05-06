import { describe, it, expect } from 'vitest';
import {
  generateTransactionId,
  formatDate,
  formatExpiration,
  isApproved,
  requiresRedirect,
  describeIsoResponseCode,
  CurrencyCode,
  TestCards,
} from '../src/helpers.js';

describe('helpers', () => {
  describe('generateTransactionId', () => {
    it('returns a valid UUID v4', () => {
      const id = generateTransactionId();
      expect(id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    it('returns unique values', () => {
      const ids = new Set(Array.from({ length: 100 }, () => generateTransactionId()));
      expect(ids.size).toBe(100);
    });
  });

  describe('formatDate', () => {
    it('formats to YYYYMMDD', () => {
      expect(formatDate(new Date(2025, 11, 25))).toBe('20251225');
      expect(formatDate(new Date(2026, 0, 1))).toBe('20260101');
    });
  });

  describe('formatExpiration', () => {
    it('formats to YYMM', () => {
      expect(formatExpiration(new Date(2025, 11))).toBe('2512');
      expect(formatExpiration(new Date(2026, 0))).toBe('2601');
    });
  });

  describe('isApproved', () => {
    it('returns true for approved + code 00', () => {
      expect(isApproved({ Approved: true, IsoResponseCode: '00' })).toBe(true);
    });

    it('returns false for declined', () => {
      expect(isApproved({ Approved: false, IsoResponseCode: '51' })).toBe(false);
      expect(isApproved({ Approved: true, IsoResponseCode: '05' })).toBe(false);
    });
  });

  describe('requiresRedirect', () => {
    it('returns true when RedirectData is present', () => {
      expect(requiresRedirect({ RedirectData: '<html>form</html>' })).toBe(true);
    });

    it('returns false when RedirectData is absent', () => {
      expect(requiresRedirect({})).toBe(false);
      expect(requiresRedirect({ RedirectData: null })).toBe(false);
      expect(requiresRedirect({ RedirectData: '' })).toBe(false);
    });
  });

  describe('describeIsoResponseCode', () => {
    it('describes common codes', () => {
      expect(describeIsoResponseCode('00')).toBe('Approved');
      expect(describeIsoResponseCode('51')).toBe('Insufficient funds');
      expect(describeIsoResponseCode('54')).toBe('Expired card');
    });

    it('handles unknown codes', () => {
      expect(describeIsoResponseCode('XX')).toContain('Unknown code');
      expect(describeIsoResponseCode(null)).toBe('Unknown');
    });
  });

  describe('CurrencyCode', () => {
    it('has common Caribbean and international codes', () => {
      expect(CurrencyCode.USD).toBe('840');
      expect(CurrencyCode.BMD).toBe('060');
      expect(CurrencyCode.JMD).toBe('388');
      expect(CurrencyCode.EUR).toBe('978');
    });
  });

  describe('TestCards', () => {
    it('has Visa and Mastercard test cards', () => {
      expect(TestCards.VISA_CHALLENGE.CardPan).toBe('4000000000002503');
      expect(TestCards.MASTERCARD.CardPan).toBe('5115010000000001');
      expect(TestCards.MASTERCARD_DECLINE.CardPan).toBe('5115010000000002');
    });
  });
});
