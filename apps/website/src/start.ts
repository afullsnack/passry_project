import {
  createCsrfMiddleware,
  createMiddleware,
  createStart,
} from '@tanstack/react-start'

const redirectWwwToApex = createMiddleware().server(({ next, request }) => {
  const url = new URL(request.url)
  if (url.hostname.toLowerCase() === 'www.passry.com') {
    url.hostname = 'passry.com'
    return Response.redirect(url.href, 301)
  }
  return next()
})

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
})

export const startInstance = createStart(() => ({
  requestMiddleware: [redirectWwwToApex, csrfMiddleware],
}))
