import { test, expect } from '@playwright/test'

const MCP_URL = process.env.MCP_URL!

test('OAuth discovery chain is intact', async ({ request }) => {
  const response = await request.post(MCP_URL, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    data: { jsonrpc: '2.0', id: 1, method: 'tools/list' },
  })

  expect(response.status()).toBe(401)

  const header = response.headers()['www-authenticate'] ?? ''
  const metadataUrl = header.match(/resource_metadata="([^"]+)"/)?.[1]
  expect(metadataUrl).toBeTruthy()

  const metadata = await (await request.get(metadataUrl!)).json()
  expect(metadata.resource).toBe(MCP_URL)
  expect(metadata.authorization_servers?.length).toBeGreaterThan(0)

  // RFC 8414 inserts the well-known segment before the issuer path. This works
  // as written only for an issuer at a domain root, which Checkly's is.
  const issuer = metadata.authorization_servers[0]
  const asMetadataUrl = new URL('/.well-known/oauth-authorization-server', issuer).toString()
  const authServer = await (await request.get(asMetadataUrl)).json()

  expect(authServer.code_challenge_methods_supported).toContain('S256')
  expect(authServer.token_endpoint).toBeTruthy()
})
