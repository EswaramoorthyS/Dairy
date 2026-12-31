import { lazy } from 'react'

/*
 * The inner pages, each split into its own file that loads on first visit,
 * so the home page doesn't wait for their code. Layout wraps the page in
 * <Suspense>, so the header and footer show straight away.
 *
 * They live here, not in routes.tsx, because fast refresh needs a file to
 * export only components.
 */
export const Farm = lazy(() => import('@/pages/Farm').then((page) => ({ default: page.Farm })))
export const FarmToDoor = lazy(() =>
  import('@/pages/FarmToDoor').then((page) => ({ default: page.FarmToDoor })),
)
export const Products = lazy(() =>
  import('@/pages/Products').then((page) => ({ default: page.Products })),
)
export const SmartFarm = lazy(() =>
  import('@/pages/SmartFarm').then((page) => ({ default: page.SmartFarm })),
)
export const Subscribe = lazy(() =>
  import('@/pages/Subscribe').then((page) => ({ default: page.Subscribe })),
)
