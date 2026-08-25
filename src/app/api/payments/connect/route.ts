import { NextResponse } from 'next/server';
import { getPaymentProvider } from '@/lib/payments';

export async function POST(request: Request) {
  try {
    const { userId, email, college } = await request.json();
    if (!userId || !email) {
      return NextResponse.json({ error: 'User ID and email are required' }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const provider = getPaymentProvider();

    const result = await provider.createConnectedAccount({
      userId,
      email,
      college: college || 'Campus Member',
      returnUrl: `${baseUrl}/seller/setup?connected=true`,
      refreshUrl: `${baseUrl}/seller/setup?reauth=true`,
    });

    return NextResponse.json(result);
  } catch (err: any) {
    console.error('Stripe Connect onboarding error:', err);
    return NextResponse.json({ error: err.message || 'Failed to generate onboarding link' }, { status: 500 });
  }
}
