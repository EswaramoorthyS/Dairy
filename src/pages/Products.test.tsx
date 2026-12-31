import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { allProducts, dairyProducts, formatPrice, milks } from '@/data/products'
import { renderRoute } from '@/test/renderRoute'

describe('Products page', () => {
  it('links every product in the chiller to its details', async () => {
    renderRoute('/products')

    const chiller = await screen.findByRole('region', { name: 'In the chiller today' })
    const links = within(chiller).getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      allProducts.map((product) => `/products#${product.id}`),
    )
  })

  it('lists each milk’s sizes and prices, with a way to get it delivered', async () => {
    renderRoute('/products')

    const milkSection = await screen.findByRole('region', { name: 'Milk' })
    expect(within(milkSection).getAllByRole('article')).toHaveLength(milks.length)

    const a2 = within(milkSection).getByRole('list', { name: 'A2 Sahiwal milk sizes and prices' })
    expect(
      within(a2)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual([`500 ml${formatPrice(48)}`, `1 litre${formatPrice(94)}`])
    expect(
      within(milkSection).getByRole('link', { name: 'Get A2 Sahiwal milk every morning' }),
    ).toHaveAttribute('href', '/subscribe?add=a2#plan')
  })

  it('offers each dairy product as an add-on to deliveries', async () => {
    renderRoute('/products')

    const dairy = await screen.findByRole('region', { name: 'Made from our milk' })
    expect(within(dairy).getAllByRole('article')).toHaveLength(dairyProducts.length)
    expect(
      within(dairy).getByRole('link', { name: 'Add clay pot curd to my deliveries' }),
    ).toHaveAttribute('href', '/subscribe?add=curd#plan')
  })

  it('highlights and focuses the product named in the link', async () => {
    const { container } = renderRoute('/products#ghee')

    await screen.findByRole('heading', { level: 3, name: 'Cultured ghee' })
    const ghee = container.querySelector('article#ghee')
    expect(ghee).toHaveFocus()
    expect(ghee).toHaveAttribute('data-targeted', 'true')
    expect(container.querySelectorAll('article[data-targeted]')).toHaveLength(1)
  })
})
