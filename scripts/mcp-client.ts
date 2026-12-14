/**
 * A minimal client for the site's own MCP endpoint (/api/mcp), shared by the
 * cms scripts. Edits made through it get the same validation and cache
 * invalidation as an edit in the dashboard.
 *
 * Needs MCP_API_TOKEN (and optionally CMS_SYNC_URL, default the live site's
 * /api/mcp) in .env.local. Both are read when called, after the script's
 * loadEnvConfig(), since imports run first.
 */
export function mcpEndpoint(): string {
  return (
    process.env.CMS_SYNC_URL ??
    `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.economycodes.com"}/api/mcp`
  );
}

export function mcpToken(): string | undefined {
  return process.env.MCP_API_TOKEN || undefined;
}

let requestId = 0;

/** One MCP tools/call over Streamable HTTP; returns the tool's JSON result. */
export async function callTool<T>(name: string, args: object): Promise<T> {
  const response = await fetch(mcpEndpoint(), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${mcpToken()}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: ++requestId,
      method: "tools/call",
      params: { name, arguments: args },
    }),
  });
  if (!response.ok) {
    throw new Error(
      `${name}: HTTP ${response.status} ${await response.text()}`,
    );
  }
  const message = (await response.json()) as {
    result?: { isError?: boolean; content: { type: string; text: string }[] };
    error?: { message: string };
  };
  if (message.error) throw new Error(`${name}: ${message.error.message}`);
  const text = message.result?.content.find((c) => c.type === "text")?.text;
  if (message.result?.isError || text === undefined) {
    throw new Error(`${name}: ${text ?? "no result"}`);
  }
  return JSON.parse(text) as T;
}
