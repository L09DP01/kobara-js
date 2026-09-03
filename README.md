# Kobara JavaScript / TypeScript SDK

Client TypeScript serveur pour créer des paiements et des retraits Kobara. N'utilisez jamais une Secret API Key dans un navigateur ou une application mobile.

```bash
npm install kobara-js
```

```ts
import { KobaraClient } from "kobara-js";

const kobara = new KobaraClient({ apiKey: process.env.KOBARA_SECRET_KEY! });
const payment = await kobara.payments.create({
  amount: 1500,
  currency: "HTG",
  provider: "kobara",
  success_url: "https://shop.example/success",
  cancel_url: "https://shop.example/cancel",
}, { idempotencyKey: "payment-1001" });

console.log(payment.data.checkout_url);
```

Les paiements prennent en charge le checkout unifié, MonCash, NatCash, carte, PayPal, Apple Pay et Google Pay selon les activations du marchand. Les retraits API acceptent uniquement `moncash` et `natcash`.

```ts
await kobara.withdrawals.create({
  amount: 1000,
  method: "natcash",
  account_currency: "HTG",
  wallet: "50941234567",
});
```

L'URL par défaut est `https://api.kobara.app/v1`. La clé d'idempotence est générée automatiquement si elle est omise.

Documentation: https://docs.kobara.app/docs/javascript-sdk
