/**
 * Auth0 settings, read from the environment only.
 *
 * There are deliberately no hard-coded fallbacks: a missing value used to fall
 * back to an old Auth0 tenant that no longer exists, which broke sign-in for
 * every MCP client without any error on our side. Now a missing value fails
 * loudly instead.
 */

const trimSlash = (url: string) => url.replace(/\/+$/, "");

/** Auth0 tenant URL without a trailing slash, e.g. https://hitl.eu.auth0.com */
export function auth0Issuer(): string | undefined {
  const issuer = process.env.AUTH0_ISSUER_URL?.trim();
  return issuer ? trimSlash(issuer) : undefined;
}

/** The Auth0 API identifier that access tokens must be issued for. */
export function auth0Audience(): string | undefined {
  return process.env.AUTH0_AUDIENCE?.trim() || undefined;
}

export function missingAuth0Config(): Response {
  console.error("AUTH0_ISSUER_URL and AUTH0_AUDIENCE must be set");
  return new Response(
    JSON.stringify({ error: "server_misconfigured", error_description: "Auth0 is not configured on this server" }),
    { status: 500, headers: { "Content-Type": "application/json" } },
  );
}
