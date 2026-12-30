import { NextRequest, NextResponse } from 'next/server';
import {
  deleteSubmissionByRef,
  isOwnerEmail,
  isSupabaseServerConfigured,
  isValidStatus,
  listAllSubmissions,
  submissionsToCsv,
  updateSubmissionStatusByRef,
  verifySupabaseBearerUser,
} from '@/lib/supabase-server';

async function requireOwner(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return {
      error: NextResponse.json(
        {
          ok: false,
          code: 'SUPABASE_NOT_CONFIGURED',
          error:
            'Supabase is not connected yet. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, and SUPABASE_SECRET_KEY in your environment variables.',
        },
        { status: 503 }
      ),
    };
  }

  const user = await verifySupabaseBearerUser(req);
  if (!user) {
    return {
      error: NextResponse.json({ ok: false, error: 'Please sign in with Supabase.' }, { status: 401 }),
    };
  }

  if (!isOwnerEmail(user.email)) {
    return {
      error: NextResponse.json(
        { ok: false, error: 'This account is not authorized to view Ripeyield submissions.' },
        { status: 403 }
      ),
    };
  }

  return { user };
}

export async function GET(req: NextRequest) {
  try {
    const auth = await requireOwner(req);
    if ('error' in auth) return auth.error;

    const submissions = await listAllSubmissions();
    const format = new URL(req.url).searchParams.get('format');
    if (format === 'csv') {
      return new NextResponse(submissionsToCsv(submissions), {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="ripeyield-submissions.csv"',
          'Cache-Control': 'no-store',
        },
      });
    }

    return NextResponse.json(
      { ok: true, ownerEmail: auth.user.email ?? '', count: submissions.length, submissions },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error: unknown) {
    console.error('Admin GET submissions failed:', error);
    const message = error instanceof Error ? error.message : 'Failed to load submissions.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const auth = await requireOwner(req);
    if ('error' in auth) return auth.error;

    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
    }

    const referenceId =
      typeof body.referenceId === 'string' ? body.referenceId.trim().slice(0, 40) : '';
    if (!referenceId || !isValidStatus(body.status)) {
      return NextResponse.json({ ok: false, error: 'Invalid referenceId or status.' }, { status: 400 });
    }

    const updated = await updateSubmissionStatusByRef(referenceId, body.status);
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Submission not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, referenceId, status: body.status });
  } catch (error: unknown) {
    console.error('Admin PATCH submission failed:', error);
    const message = error instanceof Error ? error.message : 'Failed to update status.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const auth = await requireOwner(req);
    if ('error' in auth) return auth.error;

    const referenceId = new URL(req.url).searchParams.get('referenceId')?.trim().slice(0, 40) ?? '';
    if (!referenceId) {
      return NextResponse.json({ ok: false, error: 'Missing referenceId.' }, { status: 400 });
    }

    const deleted = await deleteSubmissionByRef(referenceId);
    if (!deleted) {
      return NextResponse.json({ ok: false, error: 'Submission not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true, referenceId });
  } catch (error: unknown) {
    console.error('Admin DELETE submission failed:', error);
    const message = error instanceof Error ? error.message : 'Failed to delete submission.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
