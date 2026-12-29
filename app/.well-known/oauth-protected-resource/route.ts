import {
  metadataCorsOptionsRequestHandler,
  generateProtectedResourceMetadata,
} from "mcp-handler";
import { NextRequest } from "next/server";

import { auth0Issuer, missingAuth0Config } from "@/lib/auth0-config";

/**
 * OAuth Protected Resource Metadata endpoint
 * Dynamically generates the resource URL based on the request
 */
function handler(req: NextRequest) {
  const issuer = auth0Issuer();
  if (!issuer) return missingAuth0Config();

  // Get the host from the request headers
  const host = req.headers.get('host');
  const protocol = req.headers.get('x-forwarded-proto') ||
                   (host?.includes('localhost') ? 'http' : 'https');

  // Build the resource URL
  const resourceUrl = `${protocol}://${host}/mcp`;

  // Generate the metadata
  const metadata = generateProtectedResourceMetadata({
    authServerUrls: [issuer],
    resourceUrl: resourceUrl,
  });

  // Add client_id if configured (for ChatGPT to use pre-configured client)
  // This prevents ChatGPT from using dynamic client registration
  if (process.env.AUTH0_CHATGPT_CLIENT_ID) {
    (metadata as any).client_id = process.env.AUTH0_CHATGPT_CLIENT_ID;
  }

  return new Response(JSON.stringify(metadata), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

const corsHandler = metadataCorsOptionsRequestHandler();

export { handler as GET, corsHandler as OPTIONS };

