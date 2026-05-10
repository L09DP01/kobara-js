export interface KobaraOptions {
  /**
   * The secret API key (starts with kobara_sk_)
   */
  apiKey: string;
  /**
   * Optional base URL if you need to point to a different environment
   * Default: https://kobara.app/api/v1
   */
  baseUrl?: string;
}

export interface PaymentCreatePayload {
  amount: number;
  currency?: "HTG" | "USD";
  description?: string;
  customer?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  successUrl?: string;
  errorUrl?: string;
  metadata?: Record<string, any>;
}

export interface PaymentCreateResponse {
  id: string;
  reference: string;
  amount: number;
  status: string;
  payment_url: string | null;
}

export interface PaymentListParams {
  limit?: number;
}

export interface PaymentListResponse {
  data: any[];
}

export interface PaymentLinkCreatePayload {
  title: string;
  amount: number;
  currency?: "HTG" | "USD";
  description?: string;
  expiresAt?: string;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, any>;
}

export interface PaymentLinkCreateResponse {
  id: string;
  url: string;
  [key: string]: any;
}

export interface PaymentLinkListParams {
  limit?: number;
}

export interface PaymentLinkListResponse {
  data: any[];
}
