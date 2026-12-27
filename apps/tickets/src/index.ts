import { createRequestHandler } from '@tanstack/react-start/server'
import { getRouter } from './router'
import { routeTree } from './routeTree.gen'

export default createRequestHandler({
  routeTree,
  createRouter: getRouter,
})
