import { NextResponse } from 'next/server';
import { getPaymentProvider } from '@/lib/payments';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { listingId, amountCents, title, description, sellerId } = body;

    if (!listingId || !amountCents || !title) {
      return NextResponse.json({ error: 'Missing required order fields' }, { status: 400 });
    }

    const orderId = `ord_${Date.now()}`;
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const provider = getPaymentProvider();
    const result = await provider.createCheckoutSession({
      orderId,
      listingId,
      title,
      description,
      amountCents,
      currency: 'INR',
      buyerId: 'buyer_user',
      sellerId: sellerId || 'seller_user',
      successUrl: `${baseUrl}/checkout/success?orderId=${orderId}&listingId=${listingId}`,
      cancelUrl: `${baseUrl}/listings/${listingId}`,
    });

    return NextResponse.json({
      orderId,
      checkoutUrl: result.checkoutUrl,
      sessionId: result.sessionId,
    });
  } catch (err: any) {
    console.error('Payment checkout error:', err);
    return NextResponse.json({ error: err.message || 'Payment checkout initialization failed' }, { status: 500 });
  }
}
