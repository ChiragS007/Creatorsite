import { NextResponse, type NextRequest } from "next/server";

/**
 * Optional alias path for OAuth redirects. Configure Supabase redirect URL as
 * `/auth/callback` (recommended) or `/api/auth/callback` — this handler forwards
 * the query string to the canonical auth callback.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { supabase: string[] } },
) {
  const segments = params.supabase ?? [];
  const action = segments[0];
  const url = new URL(request.url);

  if (action === "callback" && url.searchParams.has("code")) {
    const dest = new URL("/auth/callback", url.origin);
    dest.search = url.search;
    return NextResponse.redirect(dest);
  }

  return NextResponse.json({ error: "Not found" }, { status: 404 });
}
