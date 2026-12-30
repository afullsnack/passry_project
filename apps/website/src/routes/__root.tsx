import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
// import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import TanStackQueryLayout from '../integrations/tanstack-query/layout.tsx'

import ogLogo from '@/assets/PASSRY_Logo.png?url'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import { Layout } from '@/components/craft.tsx'
import { ThemeProvider } from '@/components/theme-provider.tsx'

import NiceModal from '@ebay/nice-modal-react'

import FaviconLogoMark from '@/assets/PASSRY_Favicon.svg?url'
import { Toaster } from '@/components/ui/sonner.tsx'
import { seo } from '@/lib/utils.ts'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      ...seo({
        title: 'Passry - One app, All access',
        description:
          'Passry is one app for event tickets, merchant storefronts, and live prediction markets.',
        image: `https://passry.com/${ogLogo}`,
        keywords: 'events,tickets,storefront,prediction markets,passry',
      }),
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Figtree:wght@500&family=Inter:wght@400;500&display=swap',
      },
      // Tab icons ignore CSS/width on this link. Zoom by editing PASSRY_Favicon.svg
      // viewBox (x y w h). Smaller viewBox = bigger mark; larger = more padding.
      // Current crop: "887 31 308 442" (the mark on the 2000×488 LogoMark canvas).
      {
        rel: 'icon',
        type: 'image/svg+xml',
        sizes: '32x32',
        href: FaviconLogoMark,
      },
    ],
  }),

  component: () => (
    <RootDocument>

      <Outlet />
       {/*<TanStackRouterDevtools /> */}
      <Toaster />
      <TanStackQueryLayout />
    </RootDocument>
  ),
  notFoundComponent: () => <div>Not Found In Root</div>,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <NiceModal.Provider>
        <Layout className="transition-all duration-100 min-h-screen">
          <head>
            <HeadContent />
          </head>
          <body>
            {children}
            <Scripts />
          </body>
        </Layout>
      </NiceModal.Provider>
    </ThemeProvider>
  )
}
