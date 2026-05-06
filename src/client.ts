// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — HTTP Client
// ─────────────────────────────────────────────────────────────────────────────

import type { PowerTranzConfig, Environment } from './types.js';
import { PowerTranzHttpError } from './errors.js';

const BASE_URLS: Record<Environment, string> = {
  sandbox: 'https://staging.ptranz.com/api',
  production: 'https://gateway.ptranz.com/api',
};

export class HttpClient {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;
  private readonly timeout: number;

  constructor(config: PowerTranzConfig) {
    this.baseUrl =
      config.baseUrl?.replace(/\/+$/, '') ??
      BASE_URLS[config.environment ?? 'sandbox'];

    this.headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'PowerTranz-PowerTranzId': config.powerTranzId,
      'PowerTranz-PowerTranzPassword': config.powerTranzPassword,
    };

    this.timeout = config.timeout ?? 30_000;
  }

  /** Send a POST request and return parsed JSON */
  async post<TResponse>(path: string, body: unknown): Promise<TResponse> {
    const url = `${this.baseUrl}${path}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      const text = await response.text();
      let data: unknown;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      if (!response.ok) {
        throw new PowerTranzHttpError(response.status, data);
      }

      return data as TResponse;
    } finally {
      clearTimeout(timer);
    }
  }

  /** Send a GET request and return parsed JSON */
  async get<TResponse>(path: string): Promise<TResponse> {
    const url = `${this.baseUrl}${path}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: this.headers,
        signal: controller.signal,
      });

      const text = await response.text();
      let data: unknown;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      if (!response.ok) {
        throw new PowerTranzHttpError(response.status, data);
      }

      return data as TResponse;
    } finally {
      clearTimeout(timer);
    }
  }

  /** Health check — GET /Alive */
  async alive(): Promise<boolean> {
    try {
      await this.get('/Alive');
      return true;
    } catch {
      return false;
    }
  }
}
