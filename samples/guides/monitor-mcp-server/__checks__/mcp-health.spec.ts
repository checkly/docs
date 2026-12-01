import { test, expect } from '@playwright/test'

const MCP_URL = process.env.MCP_URL!
const MCP_TOKEN = process.env.MCP_TOKEN!
const ACCOUNT_ID = process.env.CHECKLY_ACCOUNT_ID!
const PROTOCOL_VERSION = '2025-06-18'
const EXPECTED_TOOLS = ['whoami', 'list-checks', 'get-check']

/**
 * Pull the JSON-RPC message for `wantId` out of a response body that may be
 * either plain JSON or an SSE stream. Notifications can precede the response,
 * so match on id rather than taking the first message.
 */
function rpcMessage(body: string, contentType: string, wantId: number) {
  if (!contentType.includes('text/event-stream')) {
    return JSON.parse(body)
  }
  return body
    .split(/\r?\n/)
    .filter((line) => line.startsWith('data:'))
    .map((line) => JSON.parse(line.slice('data:'.length)))
    .find((message) => message.id === wantId)
}

test('MCP server is reachable, complete and answering', async ({ request }) => {
  let sessionId: string | undefined
  let nextId = 0

  const call = async (method: string, params = {}, isNotification = false) => {
    const id = ++nextId
    const body = isNotification
      ? { jsonrpc: '2.0', method, params }
      : { jsonrpc: '2.0', id, method, params }

    const response = await request.post(MCP_URL, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        Authorization: `Bearer ${MCP_TOKEN}`,
        'MCP-Protocol-Version': PROTOCOL_VERSION,
        ...(sessionId ? { 'Mcp-Session-Id': sessionId } : {}),
      },
      data: body,
    })

    const text = await response.text()
    const contentType = response.headers()['content-type'] ?? ''

    return {
      response,
      message: isNotification ? null : rpcMessage(text, contentType, id),
    }
  }

  try {
    await test.step('handshake', async () => {
      const { response, message } = await call('initialize', {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {},
        clientInfo: { name: 'checkly-mcp-probe', version: '1.0.0' },
      })

      expect(response.status()).toBe(200)
      expect(message.error).toBeUndefined()
      expect(message.result.protocolVersion).toBe(PROTOCOL_VERSION)
      expect(message.result.capabilities.tools).toBeDefined()

      sessionId = response.headers()['mcp-session-id']
    })

    await test.step('confirm initialization', async () => {
      const { response } = await call('notifications/initialized', {}, true)
      expect(response.status()).toBe(202)
    })

    await test.step('expected tools are listed', async () => {
      const { message } = await call('tools/list')
      const names = message.result.tools.map((tool: { name: string }) => tool.name)
      expect(names).toEqual(expect.arrayContaining(EXPECTED_TOOLS))
    })

    await test.step('a real tool call returns a known answer', async () => {
      const { message } = await call('tools/call', { name: 'whoami', arguments: {} })

      expect(message.error).toBeUndefined()
      expect(message.result.isError).not.toBe(true)
      expect(JSON.stringify(message.result)).toContain(ACCOUNT_ID)
    })
  } finally {
    if (sessionId) {
      await request.delete(MCP_URL, {
        headers: {
          Authorization: `Bearer ${MCP_TOKEN}`,
          'Mcp-Session-Id': sessionId,
          'MCP-Protocol-Version': PROTOCOL_VERSION,
        },
      })
    }
  }
})
