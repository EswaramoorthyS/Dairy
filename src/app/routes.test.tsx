import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '@/test/renderRoute'

describe('routes', () => {
  it.each([
    ['/', 'Milked at 4. On your doorstep by 7.'],
    ['/farm', 'One farm, 40 acres, 120 cows'],
    ['/farm-to-door', 'From the cow to your door in under three hours'],
    ['/products', 'Milk and dairy from our own herd'],
    ['/smart-farm', 'Every bell is also a sensor'],
    ['/subscribe', 'Get fresh milk every morning'],
  ])('%s shows its page heading', async (path, heading) => {
    renderRoute(path)

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
  })

  it('shows a not-found page with a way home for unknown links', async () => {
    renderRoute('/no-such-page')

    expect(
      await screen.findByRole('heading', { level: 1, name: 'We couldn’t find that page' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/')
  })

  it('has the header and footer on every page', () => {
    renderRoute('/farm')

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
  })

  it('moves focus to the new page’s content after following a link', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const footer = screen.getByRole('contentinfo')

    await user.click(within(footer).getByRole('link', { name: 'Products' }))

    await screen.findByRole('heading', { level: 1, name: 'Milk and dairy from our own herd' })
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('leaves focus alone on the first page load', async () => {
    renderRoute('/farm')

    await screen.findByRole('heading', { level: 1, name: 'One farm, 40 acres, 120 cows' })
    expect(screen.getByRole('main')).not.toHaveFocus()
  })

  it('serves the illustration kit at /kit in development', async () => {
    renderRoute('/kit')

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Illustration kit' }),
    ).toBeInTheDocument()
    expect(
      within(screen.getByRole('main')).getByRole('button', { name: 'Pause animations' }),
    ).toBeInTheDocument()
  })
})
