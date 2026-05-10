import { KobaraClient } from "../client";
import { PaymentCreatePayload, PaymentCreateResponse, PaymentListParams, PaymentListResponse } from "../types";

export class PaymentsResource {
  private client: KobaraClient;

  constructor(client: KobaraClient) {
    this.client = client;
  }

  /**
   * Create a new MonCash payment
   */
  public async create(payload: PaymentCreatePayload): Promise<PaymentCreateResponse> {
    return this.client.request<PaymentCreateResponse>("/payments", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  /**
   * List all payments
   */
  public async list(params?: PaymentListParams): Promise<PaymentListResponse> {
    const urlParams = new URLSearchParams();
    if (params?.limit) {
      urlParams.append("limit", params.limit.toString());
    }

    const queryString = urlParams.toString();
    const endpoint = `/payments${queryString ? `?${queryString}` : ""}`;

    return this.client.request<PaymentListResponse>(endpoint, {
      method: "GET",
    });
  }

  /**
   * Retrieve a specific payment by ID
   */
  public async retrieve(id: string): Promise<any> {
    return this.client.request<any>(`/payments/${id}`, {
      method: "GET",
    });
  }
}
