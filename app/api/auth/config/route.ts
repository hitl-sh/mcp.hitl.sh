import { NextResponse } from 'next/server';

import { auth0Audience, auth0Issuer, missingAuth0Config } from '@/lib/auth0-config';

/**
 * Returns Auth0 configuration for client-side OAuth flows
 * This allows us to use environment variables without exposing secrets
 */
export async function GET() {
  const issuerUrl = auth0Issuer();
  const audience = auth0Audience();
  const clientId = process.env.AUTH0_CLIENT_ID?.trim();
  if (!issuerUrl || !audience || !clientId) return missingAuth0Config();

  return NextResponse.json({ issuerUrl, clientId, audience });
}
