// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — Main Entry Point
// ─────────────────────────────────────────────────────────────────────────────

import { HttpClient } from './client.js';
import { FinancialEndpoints, SpiEndpoints, RiskMgmtEndpoints } from './endpoints/index.js';
import type { PowerTranzConfig } from './types.js';

/**
 * PowerTranz Payment Gateway SDK
 *
 * @example
 * ```ts
 * import { PowerTranz } from 'powertranz-sdk';
 *
 * const gateway = new PowerTranz({
 *   powerTranzId: 'your-id',
 *   powerTranzPassword: 'your-password',
 *   environment: 'sandbox',
 * });
 *
 * // Simple sale
 * const result = await gateway.financial.sale({ ... });
 *
 * // SPI 3DS flow
 * const spiResult = await gateway.spi.auth({ ... });
 * // → redirect via spiResult.RedirectData
 * // → complete with gateway.spi.payment(spiToken)
 * ```
 */
export class PowerTranz {
  private readonly http: HttpClient;

  /** Financial transaction endpoints: Auth, Sale, Capture, Refund, Void, Lookup */
  public readonly financial: FinancialEndpoints;

  /** SPI (Simple Payment Integration) endpoints with 3DS, HPP, fraud check */
  public readonly spi: SpiEndpoints;

  /** Risk management endpoints: 3DS authentication, fraud check, tokenization */
  public readonly risk: RiskMgmtEndpoints;

  constructor(config: PowerTranzConfig) {
    this.http = new HttpClient(config);
    this.financial = new FinancialEndpoints(this.http);
    this.spi = new SpiEndpoints(this.http);
    this.risk = new RiskMgmtEndpoints(this.http);
  }

  /**
   * Health check — returns `true` if the gateway is reachable.
   */
  async isAlive(): Promise<boolean> {
    return this.http.alive();
  }
}

// ── Re-export everything ─────────────────────────────────────────────────────

export * from './types.js';
export * from './errors.js';
export * from './helpers.js';
export { HttpClient } from './client.js';
export { FinancialEndpoints } from './endpoints/financial.js';
export { SpiEndpoints } from './endpoints/spi.js';
export { RiskMgmtEndpoints } from './endpoints/risk.js';
