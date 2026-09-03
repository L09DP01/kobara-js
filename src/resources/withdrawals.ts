import { KobaraClient } from "../client";
import { WithdrawalCreatePayload, WithdrawalResponse } from "../types";

export class WithdrawalsResource {
  constructor(private readonly client: KobaraClient) {}

  public async create(
    payload: WithdrawalCreatePayload,
    options?: { idempotencyKey?: string }
  ): Promise<WithdrawalResponse> {
    return this.client.request<WithdrawalResponse>("/withdrawals", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Idempotency-Key": options?.idempotencyKey || globalThis.crypto.randomUUID(),
      },
    });
  }
}
