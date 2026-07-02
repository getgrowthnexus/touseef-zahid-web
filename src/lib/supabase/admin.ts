import { createClient } from "@supabase/supabase-js";

// Service-role client — bypasses RLS. Server-only: must NEVER be imported
// into client components (the service role key would leak into the bundle).
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    },
  );
}
