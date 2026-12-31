import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ChoiceGroup } from './ChoiceGroup'
import { ErrorSummary } from './ErrorSummary'
import { Field } from './Field'

describe('Field', () => {
  it('links the label, hint and error to the control', () => {
    render(
      <Field label="Pincode" hint="Six numbers." error="Enter your pincode.">
        {(control) => <input {...control} />}
      </Field>,
    )

    const input = screen.getByRole('textbox', { name: 'Pincode' })
    expect(input).toHaveAccessibleDescription('Six numbers. Enter your pincode.')
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })

  it('leaves out the description and invalid state when there is nothing to say', () => {
    render(<Field label="Name">{(control) => <input {...control} />}</Field>)

    const input = screen.getByRole('textbox', { name: 'Name' })
    expect(input).not.toHaveAttribute('aria-describedby')
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('uses the id it is given, so an error summary can link to it', () => {
    render(
      <Field id="plan-name" label="Your name">
        {(control) => <input {...control} />}
      </Field>,
    )

    expect(screen.getByRole('textbox', { name: 'Your name' })).toHaveAttribute('id', 'plan-name')
  })
})

describe('ChoiceGroup', () => {
  const options = [
    { value: 'daily', label: 'Every day' },
    { value: 'weekends', label: 'Saturday and Sunday', description: '8 deliveries a month' },
  ]

  function Radios() {
    const [value, setValue] = useState('daily')
    return (
      <ChoiceGroup
        legend="How often"
        hint="You can change it later."
        name="frequency"
        options={options}
        value={value}
        onChange={setValue}
      />
    )
  }

  function Checkboxes({ onChange }: { onChange: (value: string[]) => void }) {
    const [value, setValue] = useState<string[]>([])
    return (
      <ChoiceGroup
        legend="Extras"
        error="Pick at least one."
        name="extras"
        multiple
        look="cards"
        options={options}
        value={value}
        onChange={(next) => {
          setValue(next)
          onChange(next)
        }}
      />
    )
  }

  it('is a named group of radio buttons that picks one', async () => {
    const user = userEvent.setup()
    render(<Radios />)

    const group = screen.getByRole('group', { name: 'How often' })
    expect(group).toHaveAccessibleDescription('You can change it later.')
    expect(within(group).getByRole('radio', { name: 'Every day' })).toBeChecked()

    await user.click(within(group).getByRole('radio', { name: /Saturday and Sunday/ }))
    expect(within(group).getByRole('radio', { name: /Saturday and Sunday/ })).toBeChecked()
    expect(within(group).getByRole('radio', { name: 'Every day' })).not.toBeChecked()
  })

  it('moves between radio buttons with the arrow keys, as native radios do', async () => {
    const user = userEvent.setup()
    render(<Radios />)

    await user.tab()
    expect(screen.getByRole('radio', { name: 'Every day' })).toHaveFocus()
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('radio', { name: /Saturday and Sunday/ })).toBeChecked()
  })

  it('adds and removes checkboxes, and reports its error', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Checkboxes onChange={onChange} />)

    const group = screen.getByRole('group', { name: 'Extras' })
    expect(group).toHaveAccessibleDescription('Pick at least one.')
    expect(group).toHaveAttribute('aria-invalid', 'true')

    await user.click(within(group).getByRole('checkbox', { name: 'Every day' }))
    await user.click(within(group).getByRole('checkbox', { name: /Saturday and Sunday/ }))
    await user.click(within(group).getByRole('checkbox', { name: 'Every day' }))
    expect(onChange).toHaveBeenLastCalledWith(['weekends'])
  })
})

describe('ErrorSummary', () => {
  it('shows nothing when there are no errors', () => {
    const { container } = render(<ErrorSummary title="Fix these" errors={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('moves focus to the field without changing the address', async () => {
    const user = userEvent.setup()
    render(
      <>
        <ErrorSummary
          title="Fix 1 thing"
          errors={[{ id: 'email', message: 'Enter your email.' }]}
        />
        <label htmlFor="email">Email</label>
        <input id="email" />
      </>,
    )

    const summary = screen.getByRole('group', { name: 'Fix 1 thing' })
    await user.click(within(summary).getByRole('link', { name: 'Enter your email.' }))

    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveFocus()
    expect(window.location.hash).toBe('')
  })
})
