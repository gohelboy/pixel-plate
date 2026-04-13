import { NextResponse } from "next/server";
import { getOriginFromRequest } from "@/lib/api/request-origin";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  // Do not use only NEXT_PUBLIC_APP_URL — if it is unset in production, `new URL(path, undefined)`
  // throws and logout breaks. Derive origin from this request (works behind Vercel proxies too).
  const origin = getOriginFromRequest(request);
  return NextResponse.redirect(new URL("/", origin));
}
