import { Client } from "@neondatabase/serverless";

const ALLOWED_ORIGIN = "https://kobijob9-sys.github.io";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function json(data, status = 200, origin = "") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders(origin),
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== "GET") {
      return json({ success: false, message: "Method not allowed." }, 405, origin);
    }

    if (url.pathname === "/" || url.pathname === "/api") {
      return json({
        success: true,
        service: "Jamii Heritage API",
        status: "online",
        endpoints: ["/api/health"]
      }, 200, origin);
    }

    if (url.pathname === "/api/health") {
      if (!env.DATABASE_URL) {
        return json({ success: false, message: "Database secret DATABASE_URL is not configured." }, 503, origin);
      }

      const client = new Client(env.DATABASE_URL);
      try {
        await client.connect();
        const result = await client.query(`
          SELECT
            current_database() AS database_name,
            (SELECT COUNT(*)::int FROM information_schema.tables
             WHERE table_schema = 'public' AND table_type = 'BASE TABLE') AS table_count,
            (SELECT COUNT(*)::int FROM counties) AS county_count,
            (SELECT COUNT(*)::int FROM heritage_categories) AS category_count
        `);
        return json({
          success: true,
          service: "Jamii Heritage API",
          database: "connected",
          checks: result.rows[0]
        }, 200, origin);
      } catch (error) {
        console.error("Database health check failed:", error?.message || error);
        return json({
          success: false,
          service: "Jamii Heritage API",
          database: "connection_failed",
          message: "The Worker could not complete the database check. Review the Worker logs and DATABASE_URL secret."
        }, 500, origin);
      } finally {
        try { await client.end(); } catch {}
      }
    }

    return json({ success: false, message: "Endpoint not found." }, 404, origin);
  }
};
