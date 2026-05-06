// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — SPI (Simple Payment Integration) Endpoints
// ─────────────────────────────────────────────────────────────────────────────

import type { HttpClient } from '../client.js';
import type {
  AuthSaleRequest,
  RiskMgmtRequest,
  PaymentCompletionRequest,
  TransactionResponse,
  PaymentResponse,
} from '../types.js';

export class SpiEndpoints {
  constructor(private readonly http: HttpClient) {}

  // ── SPI Auth ─────────────────────────────────────────────────────────────

  /**
   * Start an SPI authorization flow (3DS + optional HPP + optional fraud check).
   * Returns `SpiToken` and/or `RedirectData` for the redirect step.
   *
   * **Endpoint:** `POST /spi/Auth`
   */
  async auth(request: AuthSaleRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/spi/Auth', request);
  }

  // ── SPI Sale ─────────────────────────────────────────────────────────────

  /**
   * Start an SPI sale flow (auth + capture combined).
   *
   * **Endpoint:** `POST /spi/Sale`
   */
  async sale(request: AuthSaleRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/spi/Sale', request);
  }

  // ── SPI RiskMgmt ─────────────────────────────────────────────────────────

  /**
   * Non-financial SPI call for 3DS authentication, fraud check, or tokenization.
   * Use `Tokenize: true` to tokenize a card.
   *
   * **Endpoint:** `POST /spi/RiskMgmt`
   */
  async riskMgmt(request: RiskMgmtRequest): Promise<TransactionResponse> {
    return this.http.post<TransactionResponse>('/spi/RiskMgmt', request);
  }

  // ── SPI Payment Completion ───────────────────────────────────────────────

  /**
   * Complete an SPI payment using the `SpiToken` from a prior SPI call.
   * The body is the raw SPI token string.
   *
   * **Endpoint:** `POST /spi/Payment`
   */
  async payment(spiToken: string): Promise<PaymentResponse> {
    // SPI Payment expects the raw token as the JSON body string
    return this.http.post<PaymentResponse>('/spi/Payment', spiToken);
  }
}
