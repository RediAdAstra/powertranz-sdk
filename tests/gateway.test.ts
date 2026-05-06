import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PowerTranz } from '../src/index.js';
import type { AuthSaleRequest, TransactionResponse } from '../src/index.js';

// ── Mock fetch globally ──────────────────────────────────────────────────────

const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

function mockJsonResponse(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: () => Promise.resolve(JSON.stringify(data)),
  };
}

// ── Test config ──────────────────────────────────────────────────────────────

const TEST_CONFIG = {
  powerTranzId: 'test-merchant-id',
  powerTranzPassword: 'test-password',
  environment: 'sandbox' as const,
};

describe('PowerTranz SDK', () => {
  let gateway: PowerTranz;

  beforeEach(() => {
    vi.clearAllMocks();
    gateway = new PowerTranz(TEST_CONFIG);
  });

  // ── Constructor & Config ─────────────────────────────────────────────────

  describe('constructor', () => {
    it('creates instance with sandbox config', () => {
      expect(gateway).toBeInstanceOf(PowerTranz);
      expect(gateway.financial).toBeDefined();
      expect(gateway.spi).toBeDefined();
      expect(gateway.risk).toBeDefined();
    });

    it('accepts custom base URL', () => {
      const gw = new PowerTranz({
        ...TEST_CONFIG,
        baseUrl: 'https://custom.api.com/v1',
      });
      expect(gw).toBeInstanceOf(PowerTranz);
    });
  });

  // ── Health Check ─────────────────────────────────────────────────────────

  describe('isAlive', () => {
    it('returns true when gateway responds', async () => {
      mockFetch.mockResolvedValueOnce(mockJsonResponse({ status: 'ok' }));
      const alive = await gateway.isAlive();
      expect(alive).toBe(true);
      expect(mockFetch).toHaveBeenCalledWith(
        'https://staging.ptranz.com/api/Alive',
        expect.objectContaining({ method: 'GET' }),
      );
    });

    it('returns false when gateway is down', async () => {
      mockFetch.mockRejectedValueOnce(new Error('ECONNREFUSED'));
      const alive = await gateway.isAlive();
      expect(alive).toBe(false);
    });
  });

  // ── Financial Endpoints ──────────────────────────────────────────────────

  describe('financial.sale', () => {
    const saleRequest: AuthSaleRequest = {
      CurrencyCode: '840',
      TotalAmount: 10.5,
      TransactionIdentifier: '550e8400-e29b-41d4-a716-446655440000',
      Source: {
        CardPan: '5115010000000001',
        CardExpiration: '2512',
        CardholderName: 'John Doe',
        CardCvv: '123',
      },
      ThreeDSecure: false,
      OrderIdentifier: 'ORDER-001',
    };

    it('sends correct POST to /Sale', async () => {
      const mockResponse: Partial<TransactionResponse> = {
        Approved: true,
        IsoResponseCode: '00',
        AuthorizationCode: '123456',
        TransactionIdentifier: '550e8400-e29b-41d4-a716-446655440000',
        TotalAmount: 10.5,
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.financial.sale(saleRequest);

      expect(result.Approved).toBe(true);
      expect(result.IsoResponseCode).toBe('00');
      expect(result.AuthorizationCode).toBe('123456');

      // Verify fetch was called correctly
      const [url, options] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/Sale');
      expect(options.method).toBe('POST');

      const headers = options.headers;
      expect(headers['PowerTranz-PowerTranzId']).toBe('test-merchant-id');
      expect(headers['PowerTranz-PowerTranzPassword']).toBe('test-password');

      const body = JSON.parse(options.body);
      expect(body.CurrencyCode).toBe('840');
      expect(body.TotalAmount).toBe(10.5);
      expect(body.Source.CardPan).toBe('5115010000000001');
    });

    it('handles declined transaction', async () => {
      const mockResponse: Partial<TransactionResponse> = {
        Approved: false,
        IsoResponseCode: '51',
        ResponseMessage: 'Insufficient funds',
        TransactionIdentifier: '550e8400-e29b-41d4-a716-446655440000',
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.financial.sale(saleRequest);

      expect(result.Approved).toBe(false);
      expect(result.IsoResponseCode).toBe('51');
    });
  });

  describe('financial.authorize', () => {
    it('sends POST to /Auth', async () => {
      const mockResponse: Partial<TransactionResponse> = {
        Approved: true,
        IsoResponseCode: '00',
        TransactionIdentifier: 'auth-id-123',
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.financial.authorize({
        CurrencyCode: '840',
        TotalAmount: 25.0,
        TransactionIdentifier: 'auth-id-123',
        Source: {
          CardPan: '5115010000000001',
          CardExpiration: '2512',
          CardholderName: 'Jane Doe',
        },
      });

      expect(result.Approved).toBe(true);
      const [url] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/Auth');
    });
  });

  describe('financial.capture', () => {
    it('sends POST to /Capture', async () => {
      const mockResponse: Partial<TransactionResponse> = {
        Approved: true,
        IsoResponseCode: '00',
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.financial.capture({
        TransactionIdentifier: 'auth-id-123',
        TotalAmount: 25.0,
      });

      expect(result.Approved).toBe(true);
      const [url] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/Capture');
    });
  });

  describe('financial.refund', () => {
    it('sends POST to /Refund', async () => {
      const mockResponse: Partial<TransactionResponse> = {
        Approved: true,
        IsoResponseCode: '00',
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.financial.refund({
        TransactionIdentifier: 'sale-id-123',
        TotalAmount: 5.0,
        Refund: true,
      });

      expect(result.Approved).toBe(true);
      const [url] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/Refund');
    });
  });

  describe('financial.void', () => {
    it('sends POST to /Void', async () => {
      const mockResponse = {
        TransactionIdentifier: 'sale-id-123',
        TotalAmount: 5.0,
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.financial.void({
        TransactionIdentifier: 'sale-id-123',
      });

      expect(result.TransactionIdentifier).toBe('sale-id-123');
      const [url] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/Void');
    });
  });

  describe('financial.lookup', () => {
    it('sends GET to /Transactions/{id}', async () => {
      const mockResponse = {
        TransactionIdentifier: 'lookup-id',
        IsoResponseCode: '00',
        TotalAmount: 10.0,
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.financial.lookup('lookup-id');

      expect(result.IsoResponseCode).toBe('00');
      const [url, options] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/Transactions/lookup-id');
      expect(options.method).toBe('GET');
    });
  });

  // ── SPI Endpoints ────────────────────────────────────────────────────────

  describe('spi.auth', () => {
    it('sends POST to /spi/Auth with redirect data', async () => {
      const mockResponse: Partial<TransactionResponse> = {
        Approved: false,
        SpiToken: 'spi-token-abc',
        RedirectData: '<html>3DS Challenge Form</html>',
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.spi.auth({
        CurrencyCode: '840',
        TotalAmount: 50.0,
        TransactionIdentifier: 'spi-auth-id',
        ThreeDSecure: true,
        Source: {
          CardPan: '4000000000002503',
          CardExpiration: '2512',
          CardholderName: 'Test User',
        },
        ExtendedData: {
          MerchantResponseUrl: 'https://merchant.com/callback',
          ThreeDSecure: {
            ChallengeIndicator: '01',
            ChallengeWindowSize: 4,
          },
        },
      });

      expect(result.SpiToken).toBe('spi-token-abc');
      expect(result.RedirectData).toContain('3DS Challenge Form');
      const [url] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/spi/Auth');
    });
  });

  describe('spi.payment', () => {
    it('sends POST to /spi/Payment with SPI token', async () => {
      const mockResponse = {
        Approved: true,
        IsoResponseCode: '00',
        TransactionIdentifier: 'completed-id',
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.spi.payment('spi-token-abc');

      expect(result.Approved).toBe(true);
      const [url, options] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/spi/Payment');
      expect(JSON.parse(options.body)).toBe('spi-token-abc');
    });
  });

  // ── Risk Management ──────────────────────────────────────────────────────

  describe('risk.execute', () => {
    it('sends POST to /RiskMgmt for tokenization', async () => {
      const mockResponse: Partial<TransactionResponse> = {
        Approved: true,
        PanToken: 'tok_abc123',
      };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(mockResponse));

      const result = await gateway.risk.execute({
        CurrencyCode: '840',
        TotalAmount: 0,
        TransactionIdentifier: 'risk-id-123',
        ThreeDSecure: false,
        Tokenize: true,
        Source: {
          CardPan: '5115010000000001',
          CardExpiration: '2512',
          CardholderName: 'John Doe',
        },
      });

      expect(result.PanToken).toBe('tok_abc123');
      const [url] = mockFetch.mock.calls[0];
      expect(url).toBe('https://staging.ptranz.com/api/RiskMgmt');
    });
  });

  // ── HTTP Error Handling ──────────────────────────────────────────────────

  describe('error handling', () => {
    it('throws PowerTranzHttpError on 400', async () => {
      const errorBody = { Errors: [{ Code: 'INVALID', Message: 'Bad request' }] };
      mockFetch.mockResolvedValueOnce(mockJsonResponse(errorBody, 400));

      await expect(
        gateway.financial.sale({
          CurrencyCode: '840',
          TotalAmount: 10,
          TransactionIdentifier: 'err-id',
          Source: {
            CardPan: '000',
            CardExpiration: '2512',
            CardholderName: 'Test',
          },
        }),
      ).rejects.toThrow('PowerTranz API returned HTTP 400');
    });

    it('throws on network error', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(
        gateway.financial.sale({
          CurrencyCode: '840',
          TotalAmount: 10,
          TransactionIdentifier: 'net-err-id',
          Source: {
            CardPan: '5115010000000001',
            CardExpiration: '2512',
            CardholderName: 'Test',
          },
        }),
      ).rejects.toThrow('Network error');
    });
  });
});
