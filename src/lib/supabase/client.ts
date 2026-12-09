import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

const missingConfig = {
  message:
    "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel project settings.",
};

function createUnavailableClient() {
  const query: any = {
    select() { return query; },
    insert() { return query; },
    update() { return query; },
    delete() { return query; },
    eq() { return query; },
    order() { return query; },
    limit() { return query; },
    single() { return Promise.resolve({ data: null, error: missingConfig }); },
    maybeSingle() { return Promise.resolve({ data: null, error: missingConfig }); },
    then(resolve: (value: unknown) => unknown, reject?: (reason: unknown) => unknown) {
      return Promise.resolve({ data: null, error: missingConfig }).then(resolve, reject);
    },
  };

  return {
    auth: {
      getUser: async () => ({ data: { user: null }, error: missingConfig }),
      signInWithPassword: async () => ({
        data: { user: null, session: null },
        error: missingConfig,
      }),
      signOut: async () => ({ error: null }),
    },
    from: () => query,
    storage: {
      from: () => ({
        upload: async () => ({ data: null, error: missingConfig }),
        getPublicUrl: () => ({ data: { publicUrl: "" } }),
      }),
    },
  } as unknown as SupabaseClient;
}

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function createClient() {
  if (!isSupabaseConfigured()) return createUnavailableClient();
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
