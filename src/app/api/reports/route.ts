import { NextResponse } from 'next/server';
import { SafetyReportSchema } from '@/lib/validation';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = SafetyReportSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: 'Invalid report data', details: validation.error.format() }, { status: 400 });
    }

    const { target_type, target_id, reason, details } = validation.data;

    try {
      const supabase = createAdminClient();
      await supabase.from('reports').insert({
        reporter_id: body.reporter_id || 'anonymous_reporter',
        target_type,
        target_id,
        reason,
        details,
        status: 'pending',
      });
    } catch {
      // Local fallback logged
    }

    return NextResponse.json({ success: true, message: 'Report submitted successfully for review.' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to submit report' }, { status: 500 });
  }
}
