import { KobaraClient } from "../client";
import { PaymentLinkCreatePayload, PaymentLinkCreateResponse, PaymentLinkListParams, PaymentLinkListResponse } from "../types";

export class PaymentLinksResource {
  private client: KobaraClient;

  constructor(client: KobaraClient) {
    this.client = client;
  }

  /**
   * Create a new payment link
   */
  public async create(payload: PaymentLinkCreatePayload): Promise<PaymentLinkCreateResponse> {
    return this.client.request<PaymentLinkCreateResponse>("/payment-links", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  /**
   * List all payment links
   */
  public async list(params?: PaymentLinkListParams): Promise<PaymentLinkListResponse> {
    const urlParams = new URLSearchParams();
    if (params?.limit) {
      urlParams.append("limit", params.limit.toString());
    }

    const queryString = urlParams.toString();
    const endpoint = `/payment-links${queryString ? `?${queryString}` : ""}`;

    return this.client.request<PaymentLinkListResponse>(endpoint, {
      method: "GET",
    });
  }
}
