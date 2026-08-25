import { NextResponse } from 'next/server';
import { getPaymentProvider } from '@/lib/payments';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const signature = request.headers.get('stripe-signature') || '';
    const rawBody = await request.text();

    const provider = getPaymentProvider();
    const eventResult = await provider.verifyWebhook(rawBody, signature);

    if (eventResult.handled && eventResult.orderId) {
      // Update order status in Supabase database
      try {
        const supabase = createAdminClient();
        await supabase
          .from('payment_orders')
          .update({
            status: eventResult.status || 'paid',
            payment_intent_id: eventResult.paymentIntentId || null,
            updated_at: new Date().toISOString(),
          })
          .eq('id', eventResult.orderId);

        // Audit log event
        await supabase.from('payment_events').insert({
          order_id: eventResult.orderId,
          event_type: eventResult.eventType,
          payload: eventResult.rawPayload || {},
        });
      } catch (dbErr) {
        console.warn('Webhook DB sync logged:', dbErr);
      }
    }

    return NextResponse.json({ received: true, eventType: eventResult.eventType });
  } catch (err: any) {
    console.error('Webhook verification error:', err.message);
    return NextResponse.json({ error: err.message || 'Webhook verification failed' }, { status: 400 });
  }
}
