import { KobaraClient } from "../client";
import { PaymentCreatePayload, PaymentCreateResponse } from "../types";

export class PaymentsResource {
  private client: KobaraClient;

  constructor(client: KobaraClient) {
    this.client = client;
  }

  /**
   * Create a payment using the unified checkout or a supported provider.
   */
  public async create(
    payload: PaymentCreatePayload,
    options?: { idempotencyKey?: string }
  ): Promise<PaymentCreateResponse> {
    return this.client.request<PaymentCreateResponse>("/payments", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Idempotency-Key": options?.idempotencyKey || globalThis.crypto.randomUUID(),
      },
    });
  }
}
