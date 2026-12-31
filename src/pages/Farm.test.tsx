import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { careDay, farmPlaces, herdCows, landCare, landUse, seasons } from '@/data/farm'
import { site } from '@/data/site'
import { renderRoute } from '@/test/renderRoute'

describe('The farm page', () => {
  it('shows a place’s details when its pin on the map is chosen', async () => {
    const user = userEvent.setup()
    renderRoute('/farm')

    const map = await screen.findByRole('group', { name: 'Places on the farm map' })
    const pins = within(map).getAllByRole('button')
    expect(pins).toHaveLength(farmPlaces.length)
    expect(pins[0]).toHaveAttribute('aria-pressed', 'true')

    await user.click(within(map).getByRole('button', { name: 'Biogas plant' }))

    expect(within(map).getByRole('button', { name: 'Biogas plant' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(pins[0]).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('heading', { level: 3, name: 'Biogas plant' })).toBeInTheDocument()
  })

  it('introduces a cow when she is chosen in the pasture', async () => {
    const user = userEvent.setup()
    renderRoute('/farm')

    const herd = await screen.findByRole('list', { name: 'Cows' })
    expect(within(herd).getAllByRole('button')).toHaveLength(herdCows.length)
    expect(screen.getByRole('heading', { level: 3, name: herdCows[0].name })).toBeInTheDocument()

    const gauri = herdCows.find((cow) => cow.id === 'gauri')!
    await user.click(within(herd).getByRole('button', { name: /^Gauri/ }))

    expect(within(herd).getByRole('button', { name: /^Gauri/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('heading', { level: 3, name: 'Gauri' })).toBeInTheDocument()
    expect(screen.getByText(gauri.about)).toBeInTheDocument()
  })

  it('walks through the herd’s day in order', async () => {
    renderRoute('/farm')

    const day = await screen.findByRole('region', { name: 'A day for the herd' })
    const steps = within(day).getAllByRole('listitem')
    expect(steps).toHaveLength(careDay.length)
    expect(steps[0]).toHaveTextContent(careDay[0].title)
  })

  it('shows how the land is used, acre by acre', async () => {
    renderRoute('/farm')

    const land = await screen.findByRole('region', { name: 'How we use the 40 acres' })
    const uses = within(within(land).getByRole('list', { name: 'Land use' })).getAllByRole(
      'listitem',
    )
    expect(uses).toHaveLength(landUse.length)
    expect(uses[0]).toHaveTextContent('Fodder fields22 acres')
    for (const item of landCare) {
      expect(within(land).getByRole('heading', { level: 3, name: item.title })).toBeInTheDocument()
    }
  })

  it('accounts for every acre of the farm', () => {
    expect(landUse.reduce((total, use) => total + use.acres, 0)).toBe(site.facts.acres)
  })

  it('walks through the seasons and marks the one we are in', async () => {
    renderRoute('/farm')

    const year = await screen.findByRole('region', { name: 'The farm through the year' })
    const names = within(year)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent)
    expect(names).toEqual(seasons.map((season) => season.name))
    expect(within(year).getAllByText('Now')).toHaveLength(1)
  })

  it('covers all twelve months in the seasons, once each', () => {
    const months = seasons.flatMap((season) => season.monthNumbers).sort((a, b) => a - b)
    expect(months).toEqual(Array.from({ length: 12 }, (_, index) => index))
  })
})
