import { PaymentProvider } from './types';
import { StripePaymentProvider } from './stripe-provider';
import { MockPaymentProvider } from './mock-provider';

export * from './types';
export { StripePaymentProvider } from './stripe-provider';
export { MockPaymentProvider } from './mock-provider';

let cachedProvider: PaymentProvider | null = null;

export function getPaymentProvider(): PaymentProvider {
  if (cachedProvider) return cachedProvider;

  const providerType = process.env.NEXT_PUBLIC_PAYMENT_PROVIDER || 'mock';

  if (providerType === 'stripe' && process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== 'sk_test_sample') {
    cachedProvider = new StripePaymentProvider();
  } else {
    cachedProvider = new MockPaymentProvider();
  }

  return cachedProvider;
}
