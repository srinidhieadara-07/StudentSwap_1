import { NextResponse } from 'next/server';
import { isAllowedCollegeEmail } from '@/lib/validation';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const isAllowed = isAllowedCollegeEmail(email);
    if (!isAllowed) {
      return NextResponse.json({
        allowed: false,
        message: 'Access is restricted exclusively to verified SRM University students (@srmist.edu.in, @srmap.edu.in, @srmuniversity.ac.in).',
      });
    }

    const domain = email.split('@')[1]?.toLowerCase().trim();

    // Check database if extra mapping exists
    try {
      const supabase = createAdminClient();
      const { data } = await supabase
        .from('allowed_email_domains')
        .select('college_name')
        .eq('domain', domain)
        .eq('is_active', true)
        .limit(1);

      if (data && data.length > 0) {
        return NextResponse.json({ allowed: true, college: data[0].college_name, domain });
      }
    } catch {
      // Offline fallback
    }

    return NextResponse.json({
      allowed: true,
      domain,
      message: 'Verified SRM University domain eligible for registration',
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Domain check error' }, { status: 500 });
  }
}
