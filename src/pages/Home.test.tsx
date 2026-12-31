import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { tourStages } from '@/data/tour'
import { renderRoute } from '@/test/renderRoute'
import { setReducedMotion } from '@/test/setup'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Home page', () => {
  describe('farm tour', () => {
    it('has a timeline with one stop for each part of the morning', async () => {
      renderRoute('/')

      const timeline = await screen.findByRole('navigation', { name: 'Morning timeline' })
      const stops = within(timeline).getAllByRole('button')
      expect(stops).toHaveLength(tourStages.length)
      expect(stops[0]).toHaveAccessibleName('4:00 AM: The bells start ringing')
      expect(stops[0]).toHaveAttribute('aria-current', 'step')
    })

    it('scrolls the tour when a timeline stop is chosen', async () => {
      const user = userEvent.setup()
      renderRoute('/')
      const timeline = await screen.findByRole('navigation', { name: 'Morning timeline' })
      vi.mocked(window.scrollTo).mockClear()

      await user.click(within(timeline).getByRole('button', { name: /^6:00 AM/ }))

      expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'smooth' }))
    })

    it('shows every scene as a still list when the visitor prefers less motion', async () => {
      setReducedMotion(true)
      renderRoute('/')

      expect(
        await screen.findByRole('heading', {
          level: 1,
          name: 'Milked at 4. On your doorstep by 7.',
        }),
      ).toBeInTheDocument()
      for (const stage of tourStages) {
        expect(screen.getByRole('heading', { level: 2, name: stage.title })).toBeInTheDocument()
      }
      expect(screen.queryByRole('navigation', { name: 'Morning timeline' })).not.toBeInTheDocument()
    })
  })

  describe('milking board', () => {
    it('gives screen readers the final numbers', async () => {
      renderRoute('/')

      const board = await screen.findByRole('region', { name: 'This morning on the farm' })
      expect(within(board).getByText('1,794')).toBeInTheDocument()
      expect(within(board).getByText('3.8')).toBeInTheDocument()
      expect(within(board).getByText('118')).toBeInTheDocument()
      expect(within(board).getByText('of 120')).toBeInTheDocument()
    })

    it('lists the vans out on delivery with their progress', async () => {
      renderRoute('/')

      const table = await screen.findByRole('table', { name: 'Vans out this morning' })
      const rows = within(table).getAllByRole('row')
      expect(rows).toHaveLength(7)
      expect(within(rows[3]).getByRole('rowheader')).toHaveTextContent('HB-03Hillview')
      expect(within(rows[3]).getByText('59 of 71')).toBeInTheDocument()
      expect(within(rows[3]).getByText('On the way')).toBeInTheDocument()
      expect(within(table).getAllByText('Delivered')).toHaveLength(3)
    })
  })

  describe('product shelf', () => {
    it('links each milk to its product details, with its price', async () => {
      renderRoute('/')

      const shelf = await screen.findByRole('region', { name: 'Fresh today' })
      const fullCream = within(shelf).getByRole('link', { name: /Full cream milk/ })
      expect(fullCream).toHaveAttribute('href', '/products#full-cream')
      expect(fullCream).toHaveTextContent('₹36')
      expect(within(shelf).getByRole('link', { name: /A2 Sahiwal milk/ })).toHaveTextContent('₹48')
      expect(within(shelf).getByRole('link', { name: 'See all dairy products' })).toHaveAttribute(
        'href',
        '/products#dairy',
      )
      expect(within(shelf).getByRole('link', { name: 'Trace your pack' })).toHaveAttribute(
        'href',
        '/farm-to-door#trace',
      )
    })
  })

  describe('subscribe band', () => {
    it('rings the bell with a short chime', async () => {
      const start = vi.fn()
      class FakeAudioContext {
        currentTime = 0
        destination = {}
        createOscillator() {
          return {
            type: '',
            frequency: { value: 0 },
            connect: (node: unknown) => node,
            start,
            stop() {},
          }
        }
        createGain() {
          const gain = {
            gain: {
              setValueAtTime() {},
              linearRampToValueAtTime() {},
              exponentialRampToValueAtTime() {},
            },
            connect: (node: unknown) => node,
          }
          return gain
        }
      }
      vi.stubGlobal('AudioContext', FakeAudioContext)
      const user = userEvent.setup()
      renderRoute('/')

      await user.click(await screen.findByRole('button', { name: 'Ring the bell' }))

      expect(start).toHaveBeenCalledTimes(3)
    })

    it('still works when the browser has no Web Audio', async () => {
      vi.stubGlobal('AudioContext', undefined)
      const user = userEvent.setup()
      renderRoute('/')

      await user.click(await screen.findByRole('button', { name: 'Ring the bell' }))

      expect(screen.getByRole('link', { name: 'Choose your milk' })).toHaveAttribute(
        'href',
        '/subscribe',
      )
    })
  })
})
