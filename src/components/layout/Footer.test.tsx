import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { setAnimationsPaused } from '@/hooks/useAnimationsPaused'
import { renderRoute } from '@/test/renderRoute'

afterEach(() => {
  setAnimationsPaused(false)
  window.localStorage.clear()
})

describe('Footer', () => {
  it('pauses and plays the animations on every page, and remembers the choice', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const footer = screen.getByRole('contentinfo')

    await user.click(within(footer).getByRole('button', { name: 'Pause animations' }))

    expect(document.documentElement).toHaveClass('scene-paused')
    expect(window.localStorage.getItem('hundred-bells:animations-paused')).toBe('true')
    const play = within(footer).getByRole('button', { name: 'Play animations' })

    await user.click(play)
    expect(document.documentElement).not.toHaveClass('scene-paused')
    expect(within(footer).getByRole('button', { name: 'Pause animations' })).toBe(play)
  })

  it('lists the contact details and every page', () => {
    renderRoute('/')
    const footer = screen.getByRole('contentinfo')

    const nav = within(footer).getByRole('navigation', { name: 'Footer' })
    expect(within(nav).getAllByRole('link')).toHaveLength(5)
    expect(within(footer).getByRole('link', { name: '+91 98765 43210' })).toHaveAttribute(
      'href',
      'tel:+919876543210',
    )
    expect(footer).toHaveTextContent('Milk delivered 6:00 to 7:00 AM')
  })
})
