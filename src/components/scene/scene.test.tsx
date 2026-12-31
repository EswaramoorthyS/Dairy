import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Barn,
  Cow,
  DairyPlant,
  Doorstep,
  FeedTrough,
  FeedTruck,
  GrassTuft,
  HayBale,
  MilkCan,
  MilkingHall,
  MilkingMachine,
  MilkPacket,
  MilkVan,
  PackingLine,
  Pond,
  TownStreet,
  Tree,
  Vet,
  WindTurbine,
  Worker,
} from '.'

const all = {
  Barn,
  Cow,
  DairyPlant,
  Doorstep,
  FeedTrough,
  FeedTruck,
  GrassTuft,
  HayBale,
  MilkCan,
  MilkingHall,
  MilkingMachine,
  MilkPacket,
  MilkVan,
  PackingLine,
  Pond,
  TownStreet,
  Tree,
  Vet,
  WindTurbine,
  Worker,
}

describe('farm illustrations', () => {
  it.each(Object.entries(all))('%s is hidden from screen readers by default', (_, Drawing) => {
    const { container } = render(<Drawing />)
    const svg = container.querySelector('svg')

    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).not.toHaveAttribute('role')
  })

  it.each(Object.entries(all))(
    '%s is announced as an image when given a label',
    (name, Drawing) => {
      render(<Drawing label={`${name} drawing`} />)

      expect(screen.getByRole('img', { name: `${name} drawing` })).toBeInTheDocument()
    },
  )

  it('offsets loops by a negative delay, and can be flipped or kept still', () => {
    const { container } = render(<Cow delay={1.5} flip animated={false} />)
    const svg = container.querySelector('svg')

    expect(svg?.style.getPropertyValue('--delay')).toBe('-1.5s')
    expect(svg).toHaveAttribute('data-flip', 'true')
    expect(svg).toHaveAttribute('data-animated', 'false')
  })
})

describe('Cow', () => {
  it('wears a bell only when asked', () => {
    const { container, rerender } = render(<Cow />)
    expect(container.querySelector('[data-part="bell"]')).toBeNull()

    rerender(<Cow bell />)
    expect(container.querySelector('[data-part="bell"]')).not.toBeNull()

    rerender(<Cow bell pose="graze" />)
    expect(container.querySelector('[data-part="bell"]')).not.toBeNull()
  })

  it('draws the coat for each breed', () => {
    const { container, rerender } = render(<Cow coat="holstein" />)
    expect(container.querySelector('[data-part="patches"]')).not.toBeNull()
    expect(container.querySelector('[data-part="hump"]')).toBeNull()

    rerender(<Cow coat="sahiwal" />)
    expect(container.querySelector('[data-part="patches"]')).toBeNull()
    expect(container.querySelector('[data-part="hump"]')).not.toBeNull()
  })

  it('gives each cow its own clip path id, safe for url(#id)', () => {
    const { container } = render(
      <>
        <Cow />
        <Cow />
      </>,
    )
    const ids = [...container.querySelectorAll('clipPath')].map((clip) => clip.id)

    expect(new Set(ids).size).toBe(2)
    for (const id of ids) {
      expect(id).toMatch(/^[a-zA-Z0-9_-]+$/)
    }
  })
})

describe('Worker and Vet', () => {
  it('carries a milk can or a pitchfork', () => {
    const { container, rerender } = render(<Worker carry="can" />)
    expect(container.querySelector('[data-part="milk-can"]')).not.toBeNull()

    rerender(<Worker carry="pitchfork" />)
    expect(container.querySelector('[data-part="pitchfork"]')).not.toBeNull()
    expect(container.querySelector('[data-part="milk-can"]')).toBeNull()
  })

  it('gives the vet a health tablet and a medical bag', () => {
    const { container } = render(<Vet />)

    expect(container.querySelector('[data-part="tablet"]')).not.toBeNull()
    expect(container.querySelector('[data-part="vet-bag"]')).not.toBeNull()
  })
})

describe('Vehicles', () => {
  it('shows headlight glow only with lights on', () => {
    const { container, rerender } = render(<MilkVan />)
    expect(container.querySelector('[data-part="headlight-glow"]')).toBeNull()

    rerender(<MilkVan lights />)
    expect(container.querySelector('[data-part="headlight-glow"]')).not.toBeNull()
  })

  it('only puffs exhaust while the feed truck is moving', () => {
    const { container, rerender } = render(<FeedTruck />)
    expect(container.querySelector('[data-part="exhaust"]')).toBeNull()

    rerender(<FeedTruck moving />)
    expect(container.querySelector('[data-part="exhaust"]')).not.toBeNull()
  })
})

describe('MilkPacket', () => {
  it.each([
    ['full-cream', 'Full cream'],
    ['toned', 'Toned'],
    ['a2', 'A2 milk'],
    ['skimmed', 'Skimmed'],
  ] as const)('prints the %s label', (variant, label) => {
    const { container } = render(<MilkPacket variant={variant} volume="1 litre" />)

    expect(container).toHaveTextContent(label)
    expect(container).toHaveTextContent('1 litre')
  })
})
