import type { RouteObject } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { Farm, FarmToDoor, Products, SmartFarm, Subscribe } from './lazyPages'

/* Home loads with the app; the inner pages load on first visit (see lazyPages.ts). */

/** /kit shows every farm illustration for review. Development only: left out of builds. */
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: 'kit',
        // Shown for the moment the page code is loading on a direct visit to /kit
        HydrateFallback: () => null,
        lazy: async () => {
          const { Kit } = await import('@/pages/Kit')
          return { Component: Kit }
        },
      },
    ]
  : []

/** Every page sits inside Layout, which adds the header and footer. */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'farm', element: <Farm /> },
      { path: 'farm-to-door', element: <FarmToDoor /> },
      { path: 'products', element: <Products /> },
      { path: 'smart-farm', element: <SmartFarm /> },
      { path: 'subscribe', element: <Subscribe /> },
      ...devRoutes,
      { path: '*', element: <NotFound /> },
    ],
  },
]
