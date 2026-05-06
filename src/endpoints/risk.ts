// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — Risk Management Endpoints (3DS, Fraud Check, Tokenization)
// ─────────────────────────────────────────────────────────────────────────────

import type { HttpClient } from '../client.js';
import type {
  RiskMgmtRequest,
  PaymentResponse,
  TransactionResponse,
} from '../types.js';

export class RiskMgmtEndpoints {
  constructor(private readonly http: HttpClient) {}

  // ── RiskMgmt (FPI) ──────────────────────────────────────────────────────

  /**
   * Perform a non-financial operation: 3DS authentication, fraud check,
   * and/or card tokenization.
   *
   * Set `ThreeDSecure: true` to trigger 3DS authentication.
   * Set `FraudCheck: true` to trigger Kount fraud scoring.
   * Set `Tokenize: true` to tokenize the card PAN.
   *
   * **Endpoint:** `POST /RiskMgmt`
   */
  async execute(request: RiskMgmtRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/RiskMgmt', request);
  }

  // ── 3DS2 Authenticate ────────────────────────────────────────────────────

  /**
   * Dedicated 3DS2 authentication endpoint.
   *
   * **Endpoint:** `POST /3DS2/Authenticate`
   */
  async authenticate3DS(request: RiskMgmtRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/3DS2/Authenticate', request);
  }

  // ── FPI Payment Completion ───────────────────────────────────────────────

  /**
   * Complete an FPI payment after 3DS redirect completes.
   * The body is the SPI token string from the 3DS redirect callback.
   *
   * **Endpoint:** `POST /Payment`
   */
  async completePayment(spiToken: string): Promise<PaymentResponse> {
    return this.http.post<PaymentResponse>('/Payment', spiToken);
  }
}
