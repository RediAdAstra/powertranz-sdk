// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — Financial Transaction Endpoints
// (Auth, Sale, Capture, Refund, Void, Transaction Lookup)
// ─────────────────────────────────────────────────────────────────────────────

import type { HttpClient } from '../client.js';
import type {
  AuthSaleRequest,
  CaptureRequest,
  RefundRequest,
  VoidRequest,
  TransactionResponse,
  VoidResponse,
  TransactionLookupResponse,
} from '../types.js';

export class FinancialEndpoints {
  constructor(private readonly http: HttpClient) {}

  // ── Authorization (FPI) ──────────────────────────────────────────────────

  /**
   * Authorize a transaction (hold funds without capture).
   * Use `capture()` afterwards to settle.
   *
   * **Endpoint:** `POST /Auth`
   */
  async authorize(request: AuthSaleRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/Auth', request);
  }

  // ── Sale (FPI) ───────────────────────────────────────────────────────────

  /**
   * Auth + Capture in a single step.
   *
   * **Endpoint:** `POST /Sale`
   */
  async sale(request: AuthSaleRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/Sale', request);
  }

  // ── Capture ──────────────────────────────────────────────────────────────

  /**
   * Capture a previously authorized transaction.
   * `TotalAmount` can be <= the authorized amount.
   *
   * **Endpoint:** `POST /Capture`
   */
  async capture(request: CaptureRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/Capture', request);
  }

  // ── Refund ───────────────────────────────────────────────────────────────

  /**
   * Refund a previously captured/settled transaction.
   *
   * **Endpoint:** `POST /Refund`
   */
  async refund(request: RefundRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/Refund', request);
  }

  // ── Void ─────────────────────────────────────────────────────────────────

  /**
   * Void a transaction before settlement.
   *
   * **Endpoint:** `POST /Void`
   */
  async void(request: VoidRequest): Promise<VoidResponse> {
    return this.http.post<VoidResponse>('/Void', request);
  }

  // ── Transaction Lookup ───────────────────────────────────────────────────

  /**
   * Look up a transaction by its identifier.
   *
   * **Endpoint:** `GET /Transactions/{transactionIdentifier}`
   */
  async lookup(transactionIdentifier: string): Promise<TransactionLookupResponse> {
    return this.http.get<TransactionLookupResponse>(
      `/Transactions/${encodeURIComponent(transactionIdentifier)}`,
    );
  }
}
