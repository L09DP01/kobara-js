export interface KobaraOptions {
  /**
   * The secret API key (starts with kbr_sk_)
   */
  apiKey: string;
  /**
   * Optional base URL if you need to point to a different environment
   * Default: https://api.kobara.app/v1
   */
  baseUrl?: string;
}

export interface PaymentCreatePayload {
  amount: number;
  currency?: "HTG" | "USD";
  provider?: "kobara" | "moncash" | "moncash_web" | "moncash_ussd" | "natcash" | "natcash_web" | "natcash_ussd" | "card" | "carte" | "paypal" | "apple_pay" | "google_pay";
  description?: string;
  customer?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  success_url?: string;
  cancel_url?: string;
  metadata?: Record<string, any>;
}

export interface PaymentCreateResponse {
  status: "success";
  data: {
    id: string;
    reference: string;
    amount: number;
    net_amount: number;
    fee_amount: number;
    status: "pending" | "succeeded" | "failed" | "expired" | "refunded";
    environment: "live";
    paid_at: string | null;
    checkout_url: string;
    url: string;
    payment_url: string;
    paymentUrl: string;
  };
}

export interface WithdrawalCreatePayload {
  amount: number;
  method?: "moncash" | "natcash";
  account_currency?: "HTG" | "USD";
  wallet: string;
  description?: string;
}

export interface WithdrawalResponse {
  status: "success";
  data: {
    id: string;
    reference: string;
    status: "pending" | "pending_approval" | "completed";
    method: "moncash" | "natcash";
    amount: number;
    fees: number;
    net_amount: number;
    currency: "HTG" | "USD";
    payout_amount: number;
    payout_currency: "HTG";
    exchange_rate: number;
    wallet: string;
    description: string | null;
    created_at: string;
  };
  verification_pending?: boolean;
}
