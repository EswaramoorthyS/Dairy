import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '@/test/renderRoute'

const mainNav = () => screen.getByRole('navigation', { name: 'Main' })

describe('Header', () => {
  it('links to every main page', () => {
    renderRoute('/')

    for (const name of ['The farm', 'Farm to door', 'Products', 'Smart farm', 'Subscribe']) {
      expect(within(mainNav()).getByRole('link', { name })).toBeInTheDocument()
    }
  })

  it('marks the link for the current page', () => {
    renderRoute('/products')

    expect(within(mainNav()).getByRole('link', { name: 'Products' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(mainNav()).getByRole('link', { name: 'The farm' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('opens the mobile menu, and Escape closes it and returns focus', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const menuButton = screen.getByRole('button', { name: 'Menu' })

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton).toHaveFocus()
  })

  it('closes the mobile menu after a link is chosen', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const menuButton = screen.getByRole('button', { name: 'Menu' })

    await user.click(menuButton)
    await user.click(within(mainNav()).getByRole('link', { name: 'Smart farm' }))

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Every bell is also a sensor' }),
    ).toBeInTheDocument()
  })
})
