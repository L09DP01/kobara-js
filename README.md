# Kobara JavaScript / TypeScript SDK

Le SDK officiel pour interagir avec l'API Kobara depuis vos applications Node.js ou frontend.

## Installation

```bash
npm install kobara-js
```

## Configuration

Initialisez le client avec votre clé API secrète :

```javascript
import { KobaraClient } from 'kobara-js';

const kobara = new KobaraClient({
  apiKey: 'kobara_sk_votre_cle_secrete_ici'
});
```

## Utilisation

### Créer un paiement MonCash

```javascript
const payment = await kobara.payments.create({
  amount: 1500,
  currency: 'HTG',
  description: 'Achat sur ma boutique',
  customer: {
    name: 'Jean Dupont',
    email: 'jean@example.com'
  },
  successUrl: 'https://maboutique.com/success',
  errorUrl: 'https://maboutique.com/error'
});

console.log(payment.payment_url); // URL pour rediriger le client vers MonCash
```

### Créer un lien de paiement

```javascript
const paymentLink = await kobara.paymentLinks.create({
  title: 'Paiement pour service X',
  amount: 5000,
  currency: 'HTG'
});

console.log(paymentLink.url); // Le lien de paiement généré
```

### Lister les paiements

```javascript
const payments = await kobara.payments.list({ limit: 10 });
console.log(payments.data);
```

## Build depuis les sources

```bash
npm run build
```
