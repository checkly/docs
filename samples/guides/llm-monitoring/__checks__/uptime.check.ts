import { DnsAssertionBuilder, DnsMonitor, Frequency, SslMonitor, UrlAssertionBuilder, UrlMonitor, UrlMonitorProps } from 'checkly/constructs'

// The host the model calls go to. For your own application, add monitors for its hostname.
const HOST = process.env.LLM_HOST ?? 'api.anthropic.com'

// "Is the door open?" is a cheap question, so ask it every minute from three continents at once.
const often = {
  frequency: Frequency.EVERY_1M,
  locations: ['us-east-1', 'eu-central-1', 'ap-southeast-1'],
  runParallel: true,
} satisfies Partial<UrlMonitorProps>

new UrlMonitor('model-api-answers', {
  name: 'Model API answers',
  ...often,
  degradedResponseTime: 2000,
  maxResponseTime: 5000,
  // No API key is sent, so 401 is the healthy answer: the API is up and asking who you are.
  // shouldFail lets a 4xx pass, and the assertion then accepts nothing but that 401.
  shouldFail: true,
  request: {
    url: `https://${HOST}/v1/models`,
    assertions: [UrlAssertionBuilder.statusCode().equals(401)],
  },
})

new DnsMonitor('model-api-resolves', {
  name: 'Model API hostname resolves',
  ...often,
  request: {
    query: HOST,
    recordType: 'A',
    assertions: [DnsAssertionBuilder.jsonAnswer('$.Answer.length').greaterThan(0)],
  },
})

// A certificate changes slowly, so once an hour is enough. Degraded 14 days before it expires.
new SslMonitor('model-api-certificate', {
  name: 'Model API certificate is valid',
  ...often,
  frequency: Frequency.EVERY_1H,
  request: {
    hostname: HOST,
    sslConfig: { alertDaysBeforeExpiry: 14 },
  },
})
