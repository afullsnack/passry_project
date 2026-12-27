import {
  createStartHandler,
  defaultStreamHandler,
  createServerEntry as createCoreServerEntry,
} from '@tanstack/react-start/server'
import type { Register } from '@tanstack/react-router'
import type { RequestHandler } from '@tanstack/react-start/server'

const startFetch = createStartHandler(defaultStreamHandler)

export type ServerEntry = { fetch: RequestHandler<Register> }

export const createServerEntry: (entry: ServerEntry) => ServerEntry =
  createCoreServerEntry<Register>

function redirectWwwToApex(request: Request): Response | undefined {
  const url = new URL(request.url)
  if (url.hostname.toLowerCase() !== 'www.passry.com') return undefined
  url.hostname = 'passry.com'
  return Response.redirect(url.href, 301)
}

export default createServerEntry({
  fetch: (request, ...rest) => {
    const redirected = redirectWwwToApex(request)
    if (redirected) return redirected
    return startFetch(request, ...rest)
  },
})
