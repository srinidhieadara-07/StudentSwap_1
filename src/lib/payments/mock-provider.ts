import {
  PaymentProvider,
  CreateCheckoutParams,
  CheckoutResult,
  ConnectedAccountResult,
  AccountStatusResult,
  WebhookEventResult,
} from './types';

export class MockPaymentProvider implements PaymentProvider {
  public readonly name = 'mock';

  async createConnectedAccount(params: {
    userId: string;
    email: string;
    college: string;
    returnUrl: string;
    refreshUrl: string;
  }): Promise<ConnectedAccountResult> {
    const mockAccountId = `acct_mock_${params.userId.slice(0, 8)}`;
    return {
      accountId: mockAccountId,
      onboardingUrl: `${params.returnUrl}?mock_connected=true&account_id=${mockAccountId}`,
    };
  }

  async getAccountStatus(accountId: string): Promise<AccountStatusResult> {
    return {
      accountId,
      onboardingCompleted: true,
      payoutsEnabled: true,
    };
  }

  async createCheckoutSession(params: CreateCheckoutParams): Promise<CheckoutResult> {
    const mockSessionId = `cs_mock_${params.orderId}_${Date.now()}`;
    const checkoutUrl = `/checkout/mock?orderId=${params.orderId}&amount=${params.amountCents}&title=${encodeURIComponent(
      params.title
    )}&return=${encodeURIComponent(params.successUrl)}&cancel=${encodeURIComponent(params.cancelUrl)}`;

    return {
      sessionId: mockSessionId,
      checkoutUrl,
    };
  }

  async verifyWebhook(payload: string | Buffer, signature: string): Promise<WebhookEventResult> {
    if (signature === 'invalid_signature') {
      throw new Error('Invalid mock signature');
    }

    try {
      const data = typeof payload === 'string' ? JSON.parse(payload) : JSON.parse(payload.toString());
      return {
        handled: true,
        eventType: data.type || 'checkout.session.completed',
        orderId: data.data?.object?.metadata?.orderId || 'mock_order_123',
        status: 'paid',
        paymentIntentId: 'pi_mock_123',
        rawPayload: data,
      };
    } catch {
      return {
        handled: false,
        eventType: 'unknown',
      };
    }
  }
}
