import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { journeySteps } from '@/data/journey'
import { renderRoute } from '@/test/renderRoute'

describe('Farm to door page', () => {
  it('shows the six steps from feed to delivery, in order', async () => {
    renderRoute('/farm-to-door')

    const journey = await screen.findByRole('region', { name: 'Six steps, one morning' })
    const titles = within(journey)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent)
    expect(titles).toEqual(journeySteps.map((step) => step.title))
  })

  describe('Trace your pack', () => {
    it('shows a batch’s journey for a code typed in any case', async () => {
      const user = userEvent.setup()
      renderRoute('/farm-to-door')

      await user.type(await screen.findByRole('textbox', { name: 'Batch code' }), 'hb0412a1')
      await user.click(screen.getByRole('button', { name: 'Trace this pack' }))

      const title = screen.getByRole('heading', {
        level: 3,
        name: 'Full cream milk, batch HB-0412-A1',
      })
      expect(title).toHaveFocus()
      expect(screen.getByRole('textbox', { name: 'Batch code' })).toHaveValue('HB-0412-A1')
      expect(screen.getByText('Milked in Shed A')).toBeInTheDocument()
    })

    it('traces a sample code straight away', async () => {
      const user = userEvent.setup()
      renderRoute('/farm-to-door')

      await user.click(await screen.findByRole('button', { name: 'HB-0412-S1' }))

      expect(
        screen.getByRole('heading', { level: 3, name: 'A2 Sahiwal milk, batch HB-0412-S1' }),
      ).toHaveFocus()
    })

    it('explains what went wrong and keeps focus on the code', async () => {
      const user = userEvent.setup()
      renderRoute('/farm-to-door')

      await user.click(await screen.findByRole('button', { name: 'Trace this pack' }))

      const input = screen.getByRole('textbox', { name: 'Batch code' })
      expect(input).toHaveFocus()
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(input).toHaveAccessibleDescription(/Type the batch code from the top seal/)

      await user.type(input, 'HB-0101-Z9{Enter}')
      expect(input).toHaveAccessibleDescription(/We couldn’t find batch HB-0101-Z9/)
    })
  })

  it('scrolls to Trace your pack when the link names it', async () => {
    renderRoute('/farm-to-door#trace')

    const trace = await screen.findByRole('region', { name: 'Trace your pack' })
    expect(trace).toHaveAttribute('id', 'trace')
    expect(vi.mocked(Element.prototype.scrollIntoView).mock.contexts).toContain(trace)
  })
})
