// ─────────────────────────────────────────────────────────────────────────────
// PowerTranz SDK — TypeScript types derived from the official API specification
// ─────────────────────────────────────────────────────────────────────────────

// ── Configuration ────────────────────────────────────────────────────────────

export type Environment = 'sandbox' | 'production';

export interface PowerTranzConfig {
  /** Merchant PowerTranz ID (sent as header) */
  powerTranzId: string;
  /** Merchant PowerTranz password (sent as header) */
  powerTranzPassword: string;
  /** API base URL — overrides environment if set */
  baseUrl?: string;
  /** 'sandbox' or 'production' — defaults to 'sandbox' */
  environment?: Environment;
  /** Request timeout in ms — defaults to 30_000 */
  timeout?: number;
}

// ── Shared / Primitives ─────────────────────────────────────────────────────

export enum TransactionType {
  Auth = 1,
  Sale = 2,
  Capture = 3,
  Void = 4,
  Refund = 5,
  Credit = 6,
}

export interface PowerTranzError {
  Code: string | null;
  Message: string | null;
}

// ── Address ──────────────────────────────────────────────────────────────────

export interface Address {
  /** City — max 25 chars, no special characters */
  City?: string | null;
  /** ISO 3166 numeric country code (3 digits, e.g. "840" = US) */
  CountryCode: string;
  /** County — max 25 chars */
  County?: string | null;
  /** Email address — max 50 chars */
  EmailAddress?: string | null;
  /** First name — max 30 chars, ISO 8859 charset */
  FirstName?: string | null;
  /** Last name — max 30 chars, ISO 8859 charset */
  LastName?: string | null;
  /** Address line 1 — no special characters */
  Line1?: string | null;
  /** Address line 2 */
  Line2?: string | null;
  /** Phone number including country code */
  PhoneNumber?: string | number | null;
  PhoneNumber2?: string | null;
  PhoneNumber3?: string | null;
  /** Postal / zip code — max 10 chars, alphanumeric only */
  PostalCode?: string;
  /** ISO 3166-2 subdivision code */
  State?: string | null;
}

// ── Source (Card Data) ───────────────────────────────────────────────────────

export interface Source {
  /** Card CVV / CVC */
  CardCvv?: string | null;
  /** Expiration in YYMM format (e.g. "2512" = Dec 2025) */
  CardExpiration: string;
  /** Cardholder name as printed on card */
  CardholderName: string;
  /** Primary Account Number (full card number) */
  CardPan: string;
  /** Token (PowerTranz or third-party) */
  Token?: string | null;
  /** Token type — "PG2" for FAC tokens */
  TokenType?: string | null;
}

export interface Wallet {
  ApplePay?: Record<string, unknown>;
}

export interface SourceFPI extends Source {
  Wallet?: Wallet;
}

// ── 3D Secure ────────────────────────────────────────────────────────────────

export interface ThreeDSecureRequestData {
  /**
   * 3DS2 Authentication Indicator (threeDSRequestorAuthenticationInd).
   * Defaults to "01" (payment).
   */
  AuthenticationIndicator?: string | null;
  /**
   * Challenge indicator:
   * "01" = no preference, "02" = no challenge requested,
   * "03" = 3DS requestor challenge requested, "04" = mandate
   */
  ChallengeIndicator: string;
  /**
   * Challenge window size:
   * 1=250×400, 2=390×400, 3=500×600, 4=600×400, 5=full screen
   */
  ChallengeWindowSize: number;
  /** Message category: "01" = PA, "02" = NPA */
  MessageCategory?: string | null;
}

export interface ThreeDSecureResponse {
  AuthenticateUrl?: string | null;
  AuthenticationStatus?: string | null;
  CardEnrolled?: string | null;
  CardholderInfo?: string | null;
  Cavv?: string | null;
  DsTransId?: string | null;
  Eci?: string | null;
  FingerprintIndicator?: string | null;
  ProtocolVersion?: string | null;
  RedirectData?: string | null;
  ResponseCode?: string | null;
  StatusReason?: string | null;
  Xid?: string | null;
}

// ── Fraud Check (Kount) ─────────────────────────────────────────────────────

export interface FraudCheckRequestData {
  /** Phone number for call-center caller ID */
  CallerId?: string;
  /** Cardholder IP address */
  IPAddress?: string;
  /** Fraud control mode */
  Mode?: string;
  /** Provider name (e.g. "Kount") */
  Provider?: string;
  User_defined_field1?: string | null;
  User_defined_field2?: string | null;
}

export interface FraudCheckResponse {
  FcDetails?: Record<string, unknown> | null;
  FcProvider?: string | null;
  FcReasonCode?: string | null;
  FcResponseCode?: string | null;
  FcResponseMessage?: string | null;
  FcScore?: string | null;
  FcTransId?: string | null;
  ResponseCode?: string | null;
}

// ── Risk Management Response ─────────────────────────────────────────────────

export interface RiskManagementResponse {
  AvsResponseCode?: string | null;
  CvvResponseCode?: string | null;
  FraudCheck?: FraudCheckResponse;
  ThreeDSecure?: ThreeDSecureResponse;
}

// ── Hosted Payment Page ──────────────────────────────────────────────────────

export interface HostedPageRequestData {
  PageName?: string | null;
  PageSet?: string | null;
}

// ── Recurring ────────────────────────────────────────────────────────────────

export interface RecurringRequestData {
  /** Last date the recurring cycle can run — "YYYYMMDD" */
  ExpiryDate: string;
  /** D=Daily, W=Weekly, F=Fortnightly, M=Monthly, B=Bimonthly, Q=Quarterly, S=Semi-annual, Y=Annual */
  Frequency: 'D' | 'W' | 'F' | 'M' | 'B' | 'Q' | 'S' | 'Y';
  /** true = PowerTranz managed, false = merchant managed */
  Managed: boolean;
  /** First occurrence date — "YYYYMMDD" */
  StartDate: string;
}

// ── Extended Request Data ────────────────────────────────────────────────────

export interface ExtendedRequestData {
  FraudCheck?: FraudCheckRequestData | null;
  HostedPage?: HostedPageRequestData;
  /** Required for 3DS or any redirecting transactions */
  MerchantResponseUrl?: string;
  Recurring?: RecurringRequestData;
  ThreeDSecure?: ThreeDSecureRequestData;
  /** Browser info for device fingerprinting */
  BrowserInfo?: Record<string, unknown>;
}

// ── Request Types ────────────────────────────────────────────────────────────

/** POST /Auth or POST /Sale — FPI direct integration */
export interface AuthSaleRequest {
  /** If true, compare billing address with card-on-file */
  AddressMatch?: boolean;
  BillingAddress?: Address;
  /** ISO 4217 numeric currency code (e.g. "840" = USD) */
  CurrencyCode: string;
  ExtendedData?: ExtendedRequestData;
  /** Merchant external identifier */
  ExternalIdentifier?: string | null;
  /** Enable fraud check */
  FraudCheck?: boolean;
  /** Order identifier for grouping transactions */
  OrderIdentifier?: string;
  /** Recurring request data for PowerTranz-managed recurring */
  Recurring?: RecurringRequestData;
  /** true = initial recurring transaction */
  RecurringInitial?: boolean;
  ShippingAddress?: Address;
  /** Card / token source data */
  Source: Source | SourceFPI;
  /** Tax amount */
  TaxAmount?: number;
  /** Enable 3DS processing */
  ThreeDSecure?: boolean;
  /** Tip amount */
  TipAmount?: number;
  /** Total transaction amount */
  TotalAmount: number;
  /** GUID — must be unique per transaction */
  TransactionIdentifier: string;
}

/** POST /Capture */
export interface CaptureRequest {
  ExternalIdentifier?: string | null;
  /** Amount to capture (can be <= authorized amount) */
  TotalAmount: number;
  /** TransactionIdentifier from the original Auth response */
  TransactionIdentifier: string;
}

/** POST /Refund */
export interface RefundRequest {
  ExternalIdentifier?: string | null;
  /** true = refund, false = credit */
  Refund?: boolean;
  TaxAmount?: number;
  TipAmount?: number;
  TotalAmount: number;
  /** TransactionIdentifier from the original transaction */
  TransactionIdentifier: string;
}

/** POST /Void */
export interface VoidRequest {
  ExternalIdentifier?: string | null;
  /** TransactionIdentifier from the original transaction */
  TransactionIdentifier: string;
}

/** POST /RiskMgmt or POST /spi/RiskMgmt — non-financial (3DS, tokenize, fraud) */
export interface RiskMgmtRequest {
  CurrencyCode: string;
  ExtendedData?: ExtendedRequestData;
  ExternalIdentifier?: string | null;
  FraudCheck?: boolean;
  Recurring?: boolean;
  RecurringInitial?: boolean;
  Source: Source;
  TaxAmount?: number;
  ThreeDSecure?: boolean;
  TipAmount?: number;
  /** If true, tokenize and return PAN token */
  Tokenize?: boolean;
  TotalAmount: number;
  TransactionIdentifier: string;
}

/** POST /Payment or POST /spi/Payment — SPI payment completion */
export interface PaymentCompletionRequest {
  /** SPI token from RiskMgmt / Auth response */
  SpiToken: string;
}

// ── Response Types ───────────────────────────────────────────────────────────

/** Common fields returned by Auth / Sale / Capture / Refund responses */
export interface TransactionResponse {
  Approved: boolean;
  AuthorizationCode?: string | null;
  BillingAddress?: Address;
  CardBrand?: string | null;
  CardSuffix?: string | null;
  CurrencyCode?: string | null;
  CustomData?: Record<string, unknown> | null;
  EmvIssuerAuthenticationData?: string | null;
  EmvIssuerScripts?: string | null;
  EmvResponseCode?: string | null;
  Errors?: PowerTranzError[] | null;
  ExternalIdentifier?: string | null;
  Host?: Record<string, unknown> | null;
  HostRRN?: string | null;
  IsoResponseCode?: string | null;
  OrderIdentifier?: string | null;
  PanToken?: string | null;
  RedirectData?: string | null;
  ResponseMessage?: string | null;
  RiskManagement?: RiskManagementResponse;
  RRN?: string | null;
  SpiToken?: string | null;
  TotalAmount?: number | null;
  TransactionIdentifier?: string | null;
  TransactionType?: TransactionType;
}

/** POST /Payment and POST /spi/Payment response */
export interface PaymentResponse {
  Approved: boolean;
  AuthorizationCode?: string | null;
  BillingAddress?: Address;
  CurrencyCode?: string | null;
  Errors?: PowerTranzError[] | null;
  IsoResponseCode?: string | null;
  OrderIdentifier?: string | null;
  PanToken?: string | null;
  RedirectData?: string | null;
  ResponseMessage?: string | null;
  RiskManagement?: RiskManagementResponse;
  RRN?: string | null;
  SpiToken?: string | null;
  TotalAmount?: number | null;
  TransactionIdentifier?: string | null;
  TransactionType?: TransactionType;
}

/** POST /Void response */
export interface VoidResponse {
  BillingAddress?: Address;
  CurrencyCode?: string | null;
  SpiToken?: string | null;
  TotalAmount?: number | null;
  TransactionIdentifier?: string | null;
}

/** GET /Transactions/{id} response */
export interface TransactionLookupResponse {
  AuthorizationCode?: string | null;
  AvsResponseCode?: string | null;
  CurrencyCode?: string | null;
  CustomData?: Record<string, unknown> | null;
  CvvResponseCode?: string | null;
  ExternalBatchIdentifier?: string | null;
  ExternalGroupIdentifier?: string | null;
  ExternalIdentifier?: string | null;
  InternalResultCode?: string | null;
  IsoResponseCode?: string | null;
  OrderSummary?: Record<string, unknown> | null;
  OtherAmount?: number | null;
  ResponseMessage?: string | null;
  Rrn?: string | null;
  TaxAmount?: number | null;
  TipAmount?: number | null;
  TotalAmount?: number | null;
  TransactionIdentifier?: string | null;
  TransactionType?: TransactionType;
}

// ── Recurring Notification (webhook) ─────────────────────────────────────────

export interface RecurrencePaymentResponse {
  Approved?: boolean;
  CardBrand?: string | null;
  CurrencyCode?: string | null;
  ExternalIdentifier?: string | null;
  IsoResponseCode?: string | null;
  OrderIdentifier?: string | null;
  ResponseMessage?: string | null;
  RRN?: string | null;
  TotalAmount?: number | null;
  TransactionIdentifier?: string | null;
  TransactionType?: TransactionType;
}

export interface RecurrenceNotification {
  Active?: boolean;
  Attempts?: number;
  Cycle?: number;
  ExpiryDate?: string | null;
  Frequency?: string | null;
  LastExecutionDate?: string | null;
  Message?: string | null;
  NextExecutionDate?: string | null;
  PaymentResponse?: RecurrencePaymentResponse;
}
