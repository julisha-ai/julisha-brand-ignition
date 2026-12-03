import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

/**
 * SEC-06 Remediation:
 * Unauthenticated user-enumeration endpoint retired to prevent account enumeration
 * against auth.users. Magic Link and Password Reset flows in Login.tsx invoke
 * Supabase Auth directly with uniform responses.
 */
const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  return new Response(
    JSON.stringify({
      error: "Endpoint retired for security compliance (anti-enumeration).",
    }),
    {
      status: 410,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    }
  );
};

serve(handler);
