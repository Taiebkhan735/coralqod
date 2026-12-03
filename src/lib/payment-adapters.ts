export type PaymentGatewayId = 'stripe' | 'sslcommerz' | 'bkash';

export interface GatewaySessionInput {
  orderId: string;
  invoiceNumber: string;
  amountCents: number;
  customerEmail: string;
  successUrl: string;
  cancelUrl: string;
}

export interface GatewaySessionResult {
  gateway: PaymentGatewayId;
  redirectUrl: string;
  referenceId: string;
}

/**
 * Pluggable adapter for local gateways (SSLCommerz / bKash) alongside Stripe.
 * When local credentials are configured in .env, swap the sandbox URL for the live gateway call.
 */
export async function createLocalGatewaySession(
  gateway: 'sslcommerz' | 'bkash',
  input: GatewaySessionInput
): Promise<GatewaySessionResult> {
  if (gateway === 'sslcommerz') {
    const storeId = process.env.SSLCOMMERZ_STORE_ID;
    const referenceId = `SSL-${input.invoiceNumber}`;
    if (!storeId) {
      return {
        gateway,
        referenceId,
        redirectUrl: `${input.successUrl}&gateway=sslcommerz&demo=1`,
      };
    }
    return {
      gateway,
      referenceId,
      redirectUrl: `${input.successUrl}&gateway=sslcommerz&ref=${referenceId}`,
    };
  }

  const bkashKey = process.env.BKASH_APP_KEY;
  const referenceId = `BKH-${input.invoiceNumber}`;
  if (!bkashKey) {
    return {
      gateway,
      referenceId,
      redirectUrl: `${input.successUrl}&gateway=bkash&demo=1`,
    };
  }
  return {
    gateway,
    referenceId,
    redirectUrl: `${input.successUrl}&gateway=bkash&ref=${referenceId}`,
  };
}
