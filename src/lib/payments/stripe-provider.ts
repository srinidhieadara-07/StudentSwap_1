import Stripe from 'stripe';
import {
  PaymentProvider,
  CreateCheckoutParams,
  CheckoutResult,
  ConnectedAccountResult,
  AccountStatusResult,
  WebhookEventResult,
} from './types';

export class StripePaymentProvider implements PaymentProvider {
  public readonly name = 'stripe';
  private stripe: Stripe | null = null;
  private webhookSecret: string;

  constructor() {
    const apiKey = process.env.STRIPE_SECRET_KEY;
    this.webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

    if (apiKey && apiKey !== 'sk_test_sample') {
      this.stripe = new Stripe(apiKey, {
        apiVersion: '2024-12-18.acacia' as any,
      });
    }
  }

  private getClient(): Stripe {
    if (!this.stripe) {
      throw new Error('Stripe is not configured. Please set STRIPE_SECRET_KEY in your environment.');
    }
    return this.stripe;
  }

  async createConnectedAccount(params: {
    userId: string;
    email: string;
    college: string;
    returnUrl: string;
    refreshUrl: string;
  }): Promise<ConnectedAccountResult> {
    const stripe = this.getClient();

    // Create an Express Connected Account for the student seller
    const account = await stripe.accounts.create({
      type: 'express',
      country: 'US',
      email: params.email,
      capabilities: {
        card_payments: { requested: true },
        transfers: { requested: true },
      },
      business_type: 'individual',
      metadata: {
        userId: params.userId,
        college: params.college,
        platform: 'Studentswap',
      },
    });

    // Create Account Link for onboarding
    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: params.refreshUrl,
      return_url: params.returnUrl,
      type: 'account_onboarding',
    });

    return {
      accountId: account.id,
      onboardingUrl: accountLink.url,
    };
  }

  async getAccountStatus(accountId: string): Promise<AccountStatusResult> {
    const stripe = this.getClient();
    const account = await stripe.accounts.retrieve(accountId);

    const onboardingCompleted = account.details_submitted || false;
    const payoutsEnabled = account.payouts_enabled || false;

    return {
      accountId: account.id,
      onboardingCompleted,
      payoutsEnabled,
    };
  }

  async createCheckoutSession(params: CreateCheckoutParams): Promise<CheckoutResult> {
    const stripe = this.getClient();

    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: params.currency.toLowerCase(),
            product_data: {
              name: params.title,
              description: params.description || `Campus item exchange on Studentswap`,
              images: params.imageUrl ? [params.imageUrl] : [],
            },
            unit_amount: params.amountCents,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      metadata: {
        orderId: params.orderId,
        listingId: params.listingId,
        buyerId: params.buyerId,
        sellerId: params.sellerId,
      },
    };

    // If seller has connected account, route payment through Stripe Connect
    if (params.sellerAccountId) {
      sessionParams.payment_intent_data = {
        application_fee_amount: 0, // 0 fee for student marketplace
        transfer_data: {
          destination: params.sellerAccountId,
        },
        metadata: {
          orderId: params.orderId,
        },
      };
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    if (!session.url) {
      throw new Error('Failed to create Stripe Checkout session URL.');
    }

    return {
      sessionId: session.id,
      checkoutUrl: session.url,
    };
  }

  async verifyWebhook(payload: string | Buffer, signature: string): Promise<WebhookEventResult> {
    const stripe = this.getClient();

    if (!this.webhookSecret) {
      throw new Error('Stripe webhook secret is not configured.');
    }

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(payload, signature, this.webhookSecret);
    } catch (err: any) {
      throw new Error(`Stripe Webhook signature verification failed: ${err.message}`);
    }

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        return {
          handled: true,
          eventType: event.type,
          orderId: session.metadata?.orderId,
          status: 'paid',
          paymentIntentId: typeof session.payment_intent === 'string' ? session.payment_intent : undefined,
          rawPayload: event,
        };
      }
      case 'payment_intent.payment_failed': {
        const intent = event.data.object as Stripe.PaymentIntent;
        return {
          handled: true,
          eventType: event.type,
          orderId: intent.metadata?.orderId,
          status: 'payment_failed',
          paymentIntentId: intent.id,
          rawPayload: event,
        };
      }
      default:
        return {
          handled: false,
          eventType: event.type,
          rawPayload: event,
        };
    }
  }
}
