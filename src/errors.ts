// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — Custom Error Classes
// ─────────────────────────────────────────────────────────────────────────────

import type { PowerTranzError } from './types.js';

/** Base error for all PowerTranz SDK errors */
export class PowerTranzSdkError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = 'PowerTranzSdkError';
  }
}

/** HTTP-level error (network, timeout, non-2xx status) */
export class PowerTranzHttpError extends PowerTranzSdkError {
  public readonly status: number;
  public readonly body: unknown;

  constructor(status: number, body: unknown, message?: string) {
    super(message ?? `PowerTranz API returned HTTP ${status}`);
    this.name = 'PowerTranzHttpError';
    this.status = status;
    this.body = body;
  }
}

/** API-level error — the request succeeded but the response contains errors */
export class PowerTranzApiError extends PowerTranzSdkError {
  public readonly errors: PowerTranzError[];
  public readonly isoResponseCode?: string | null;

  constructor(errors: PowerTranzError[], isoResponseCode?: string | null) {
    const msgs = errors.map((e) => `[${e.Code}] ${e.Message}`).join('; ');
    super(`PowerTranz API error: ${msgs}`);
    this.name = 'PowerTranzApiError';
    this.errors = errors;
    this.isoResponseCode = isoResponseCode;
  }
}

/** Validation error thrown before sending the request */
export class PowerTranzValidationError extends PowerTranzSdkError {
  public readonly field: string;

  constructor(field: string, message: string) {
    super(`Validation error on "${field}": ${message}`);
    this.name = 'PowerTranzValidationError';
    this.field = field;
  }
}
