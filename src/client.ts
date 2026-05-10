import { KobaraOptions } from "./types";
import { PaymentsResource } from "./resources/payments";
import { PaymentLinksResource } from "./resources/payment-links"; // Refresh IDE cache

export class KobaraClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  public readonly payments: PaymentsResource;
  public readonly paymentLinks: PaymentLinksResource;

  constructor(options: KobaraOptions) {
    if (!options.apiKey) {
      throw new Error("API Key is required to initialize KobaraClient");
    }
    
    this.apiKey = options.apiKey;
    this.baseUrl = (options.baseUrl || "https://kobara.app/api/v1").replace(/\/$/, "");

    this.payments = new PaymentsResource(this);
    this.paymentLinks = new PaymentLinksResource(this);
  }

  public async request<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
    
    const headers = new Headers(options.headers || {});
    headers.set("Authorization", `Bearer ${this.apiKey}`);
    headers.set("Content-Type", "application/json");
    headers.set("Accept", "application/json");

    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(`Kobara API Error: ${response.status} - ${data.error || response.statusText}`);
    }

    return data as T;
  }
}
