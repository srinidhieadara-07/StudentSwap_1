import { MockPaymentProvider } from '../src/lib/payments/mock-provider';
import { getPaymentProvider } from '../src/lib/payments';

describe('Payment Provider Abstraction Layer', () => {
  let provider: MockPaymentProvider;

  beforeEach(() => {
    provider = new MockPaymentProvider();
  });

  it('should create connected seller onboarding account', async () => {
    const result = await provider.createConnectedAccount({
      userId: 'user-12345678',
      email: 'seller@stanford.edu',
      college: 'Stanford University',
      returnUrl: 'http://localhost:3000/seller/setup',
      refreshUrl: 'http://localhost:3000/seller/setup',
    });

    expect(result.accountId).toContain('acct_mock_');
    expect(result.onboardingUrl).toContain('mock_connected=true');
  });

  it('should return active account status for connected sellers', async () => {
    const status = await provider.getAccountStatus('acct_mock_123');
    expect(status.onboardingCompleted).toBe(true);
    expect(status.payoutsEnabled).toBe(true);
  });

  it('should create checkout session with valid URLs', async () => {
    const session = await provider.createCheckoutSession({
      orderId: 'ord_999',
      listingId: 'listing-1',
      title: 'Calculus Textbook',
      amountCents: 4500,
      currency: 'USD',
      buyerId: 'buyer-1',
      sellerId: 'seller-1',
      successUrl: 'http://localhost:3000/checkout/success',
      cancelUrl: 'http://localhost:3000/browse',
    });

    expect(session.sessionId).toContain('cs_mock_ord_999');
    expect(session.checkoutUrl).toContain('/checkout/mock');
  });

  it('should verify webhook events and update status', async () => {
    const payload = JSON.stringify({
      type: 'checkout.session.completed',
      data: {
        object: {
          metadata: { orderId: 'ord_test_456' },
        },
      },
    });

    const eventResult = await provider.verifyWebhook(payload, 'valid_signature');
    expect(eventResult.handled).toBe(true);
    expect(eventResult.status).toBe('paid');
    expect(eventResult.orderId).toBe('ord_test_456');
  });

  it('should throw an error on invalid signature', async () => {
    await expect(provider.verifyWebhook('{}', 'invalid_signature')).rejects.toThrow(
      'Invalid mock signature'
    );
  });

  it('should resolve default provider via factory', () => {
    const defaultProvider = getPaymentProvider();
    expect(defaultProvider).toBeDefined();
    expect(typeof defaultProvider.name).toBe('string');
  });
});
