import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { monitoredCows } from '@/data/smart'
import { renderRoute } from '@/test/renderRoute'

const chartName = 'Chewing minutes in each hour, 6 AM yesterday to 6 AM today'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Smart farm page', () => {
  it('opens on the cow with an alert, and shows the vet’s replies', async () => {
    renderRoute('/smart-farm')

    const picker = await screen.findByRole('group', { name: 'Choose a cow' })
    const moti = within(picker).getByRole('button', { name: /^Moti/ })
    expect(moti).toHaveAttribute('aria-pressed', 'true')
    expect(moti).toHaveTextContent('Alert')

    const alert = screen.getByRole('heading', { level: 3, name: 'What happened overnight' })
    expect(alert.parentElement).toHaveTextContent('Seen. I’ll check on her at first light.')
    expect(screen.getByText(/After midnight: 47% less than usual/)).toBeInTheDocument()
  })

  it('switches the readings when another cow is chosen', async () => {
    const user = userEvent.setup()
    renderRoute('/smart-farm')

    const picker = await screen.findByRole('group', { name: 'Choose a cow' })
    await user.click(within(picker).getByRole('button', { name: /^Daisy/ }))

    expect(within(picker).getByRole('button', { name: /^Daisy/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByText(/No alerts for Daisy/)).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'What happened overnight' }),
    ).not.toBeInTheDocument()
  })

  it('reads the chart hour by hour with the arrow keys', async () => {
    const user = userEvent.setup()
    renderRoute('/smart-farm')

    const chart = await screen.findByRole('group', { name: chartName })
    chart.focus()
    await user.keyboard('{ArrowRight}')
    expect(within(chart).getByText('6 AM to 7 AM: 24 minutes')).toBeInTheDocument()

    await user.keyboard('{End}')
    expect(within(chart).getByText('5 AM to 6 AM: 21 minutes')).toBeInTheDocument()
  })

  it('has a table view of the chart', async () => {
    const user = userEvent.setup()
    renderRoute('/smart-farm')

    await user.click(await screen.findByText('Show these numbers as a table'))

    const table = screen.getByRole('table', { name: /Moti’s chewing minutes in each hour/ })
    const rows = within(table).getAllByRole('row')
    // One header row, then one row for each hour
    expect(rows).toHaveLength(monitoredCows[0].chewing.length + 1)
    expect(rows[1]).toHaveTextContent('6 AM to 7 AM24')
  })

  it('draws the chart at its real width, so the labels stay readable on phones', async () => {
    // A ResizeObserver that reports a 320 px wide box straight away
    class FixedWidthObserver {
      callback: ResizeObserverCallback
      constructor(callback: ResizeObserverCallback) {
        this.callback = callback
      }
      observe() {
        this.callback(
          [{ contentRect: { width: 320 } } as ResizeObserverEntry],
          this as unknown as ResizeObserver,
        )
      }
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', FixedWidthObserver)
    renderRoute('/smart-farm')

    const chart = await screen.findByRole('group', { name: chartName })
    expect(chart.querySelector('svg')).toHaveAttribute('viewBox', '0 0 320 230')
  })
})
