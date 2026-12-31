import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { renderRoute } from '@/test/renderRoute'

/*
 * Automated accessibility checks with axe-core on every page. jsdom has no
 * layout, so colour contrast is checked in the browser instead (see PROGRESS.md);
 * everything else (names, roles, labels, landmarks, ids, headings) runs here.
 */
async function violations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
    resultTypes: ['violations'],
  })
  return results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(' ')).join(', ')})`,
  )
}

describe('accessibility', () => {
  it('reports real problems (so a pass means something)', async () => {
    const container = document.createElement('div')
    container.innerHTML = '<button type="button"></button><input type="text">'
    document.body.append(container)

    expect(await violations(container)).toEqual([
      expect.stringMatching(/^button-name:/),
      expect.stringMatching(/^label:/),
    ])
    container.remove()
  })

  it.each([
    ['/', 'Milked at 4. On your doorstep by 7.'],
    ['/farm', 'One farm, 40 acres, 120 cows'],
    ['/farm-to-door', 'From the cow to your door in under three hours'],
    ['/products', 'Milk and dairy from our own herd'],
    ['/smart-farm', 'Every bell is also a sensor'],
    ['/subscribe', 'Get fresh milk every morning'],
    ['/no-such-page', 'We couldn’t find that page'],
  ])('%s has no axe violations', async (path, heading) => {
    const { container } = renderRoute(path)
    await screen.findByRole('heading', { level: 1, name: heading })

    expect(await violations(container)).toEqual([])
  })

  it('has no violations with the phone menu open', async () => {
    const user = userEvent.setup()
    const { container } = renderRoute('/')
    await user.click(screen.getByRole('button', { name: 'Menu' }))

    expect(await violations(container)).toEqual([])
  })

  it('has no violations while form errors and results are showing', async () => {
    const user = userEvent.setup()
    const { container } = renderRoute('/subscribe')
    await screen.findByRole('heading', { level: 1, name: 'Get fresh milk every morning' })

    await user.click(screen.getByRole('button', { name: 'Start my deliveries' }))
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    await user.type(screen.getByRole('textbox', { name: 'Your pincode' }), '600020{Enter}')

    expect(await violations(container)).toEqual([])
  })

  it('has no violations with a traced pack showing', async () => {
    const user = userEvent.setup()
    const { container } = renderRoute('/farm-to-door')
    await user.click(await screen.findByRole('button', { name: 'HB-0412-A1' }))

    expect(await violations(container)).toEqual([])
  })
})
