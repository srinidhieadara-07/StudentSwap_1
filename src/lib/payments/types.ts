import { OrderStatus } from '@/types/database';

export interface CreateCheckoutParams {
  orderId: string;
  listingId: string;
  title: string;
  description?: string;
  imageUrl?: string;
  amountCents: number;
  currency: string;
  buyerId: string;
  sellerId: string;
  sellerAccountId?: string;
  successUrl: string;
  cancelUrl: string;
}

export interface CheckoutResult {
  sessionId: string;
  checkoutUrl: string;
}

export interface ConnectedAccountResult {
  accountId: string;
  onboardingUrl: string;
}

export interface AccountStatusResult {
  accountId: string;
  onboardingCompleted: boolean;
  payoutsEnabled: boolean;
}

export interface WebhookEventResult {
  handled: boolean;
  eventType: string;
  orderId?: string;
  status?: OrderStatus;
  paymentIntentId?: string;
  rawPayload?: any;
}

export interface PaymentProvider {
  readonly name: string;
  
  createConnectedAccount(params: {
    userId: string;
    email: string;
    college: string;
    returnUrl: string;
    refreshUrl: string;
  }): Promise<ConnectedAccountResult>;

  getAccountStatus(accountId: string): Promise<AccountStatusResult>;

  createCheckoutSession(params: CreateCheckoutParams): Promise<CheckoutResult>;

  verifyWebhook(payload: string | Buffer, signature: string): Promise<WebhookEventResult>;
}
