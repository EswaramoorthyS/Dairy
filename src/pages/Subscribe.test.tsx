import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { addDays, formatDay, startOfDay, toInputDate } from '@/data/subscribe'
import { renderRoute } from '@/test/renderRoute'

async function openSubscribe(path = '/subscribe') {
  const user = userEvent.setup()
  renderRoute(path)
  await screen.findByRole('heading', { level: 1, name: 'Get fresh milk every morning' })
  return user
}

describe('Subscribe page', () => {
  describe('pincode check', () => {
    it('names the van route for a covered pincode and carries it to the plan', async () => {
      const user = await openSubscribe()
      const check = screen.getByRole('region', { name: 'Check we deliver to you' })

      await user.type(within(check).getByRole('textbox', { name: 'Your pincode' }), '600020')
      await user.click(within(check).getByRole('button', { name: 'Check my pincode' }))

      const answer = within(check).getByText('Yes, we deliver to 600 020.').parentElement
      expect(answer).toHaveTextContent(
        'Van HB-03 on the Hillview route usually reaches you by 6:40 AM',
      )
      expect(within(check).getByRole('link', { name: 'Build your milk plan' })).toHaveAttribute(
        'href',
        '/subscribe#plan',
      )
      const plan = screen.getByRole('region', { name: 'Build your milk plan' })
      expect(within(plan).getByRole('textbox', { name: 'Pincode' })).toHaveValue('600 020')
    })

    it('points to the contact form when no van goes there yet', async () => {
      const user = await openSubscribe()
      const check = screen.getByRole('region', { name: 'Check we deliver to you' })

      await user.type(
        within(check).getByRole('textbox', { name: 'Your pincode' }),
        '600 099{Enter}',
      )

      expect(within(check).getByText('Our vans don’t reach 600 099 yet.')).toBeInTheDocument()
      expect(within(check).getByRole('link', { name: 'Send us a message' })).toHaveAttribute(
        'href',
        '/subscribe#contact',
      )
    })

    it('asks for a pincode with six numbers', async () => {
      const user = await openSubscribe()
      const check = screen.getByRole('region', { name: 'Check we deliver to you' })
      const input = within(check).getByRole('textbox', { name: 'Your pincode' })

      await user.type(input, '6000{Enter}')

      expect(input).toHaveFocus()
      expect(input).toHaveAccessibleDescription(/Enter a pincode with 6 numbers/)
    })
  })

  describe('milk plan', () => {
    it('updates the price as the plan changes', async () => {
      const user = await openSubscribe()
      const summary = screen.getByRole('complementary', { name: 'Your plan' })
      // Full cream, 1 litre, every day: ₹70 × 30
      expect(summary).toHaveTextContent('₹2,100')

      await user.click(screen.getByRole('radio', { name: '1.5 litres' }))
      await user.click(screen.getByRole('checkbox', { name: /Clay pot curd/ }))

      // ₹106 × 30, plus curd ₹45 × 4 weeks
      expect(summary).toHaveTextContent('1.5 litres of full cream milk, every day')
      expect(summary).toHaveTextContent('Once a week: Clay pot curd 400 g')
      expect(summary).toHaveTextContent('₹3,360')
    })

    it('starts with the product chosen on the Products page', async () => {
      await openSubscribe('/subscribe?add=curd#plan')

      expect(screen.getByText('We’ve added clay pot curd to your plan.')).toBeInTheDocument()
      expect(screen.getByRole('checkbox', { name: /Clay pot curd/ })).toBeChecked()
      expect(screen.getByRole('radio', { name: /Full cream milk/ })).toBeChecked()
    })

    it('lists what is missing and links each problem to its field', async () => {
      const user = await openSubscribe()
      const plan = screen.getByRole('region', { name: 'Build your milk plan' })
      for (const name of ['Your name', 'Mobile number', 'Address', 'Pincode']) {
        expect(within(plan).getByRole('textbox', { name })).toBeRequired()
      }

      await user.click(screen.getByRole('button', { name: 'Start my deliveries' }))

      const summary = screen.getByRole('group', { name: 'Fix 5 things to start your deliveries' })
      expect(summary).toHaveFocus()
      expect(
        within(summary)
          .getAllByRole('link')
          .map((link) => link.textContent),
      ).toEqual([
        'Enter your name.',
        'Enter your mobile number.',
        'Enter your house number and street.',
        'Enter your pincode.',
        'Choose the day of your first delivery.',
      ])

      await user.click(within(summary).getByRole('link', { name: 'Enter your pincode.' }))
      const pincode = screen.getByRole('textbox', { name: 'Pincode' })
      expect(pincode).toHaveFocus()

      // Fixing a field clears its error from the list
      await user.type(pincode, '600 020')
      expect(
        screen.getByRole('group', { name: 'Fix 4 things to start your deliveries' }),
      ).toBeInTheDocument()
    })

    it('confirms the first delivery once the details are filled in', async () => {
      const user = await openSubscribe()
      const plan = screen.getByRole('region', { name: 'Build your milk plan' })
      const tomorrow = addDays(startOfDay(new Date()), 1)

      await user.click(within(plan).getByRole('radio', { name: /Toned milk/ }))
      await user.type(within(plan).getByRole('textbox', { name: 'Your name' }), 'Anita Rao')
      await user.type(
        within(plan).getByRole('textbox', { name: 'Mobile number' }),
        '+91 98765 43210',
      )
      await user.type(within(plan).getByRole('textbox', { name: 'Address' }), '12 Lake Street')
      await user.type(within(plan).getByRole('textbox', { name: 'Pincode' }), '600011')
      fireEvent.change(within(plan).getByLabelText('First delivery'), {
        target: { value: toInputDate(tomorrow) },
      })
      await user.click(within(plan).getByRole('button', { name: 'Start my deliveries' }))

      const done = within(plan).getByRole('heading', {
        level: 3,
        name: `Your first delivery: ${formatDay(tomorrow)}`,
      })
      expect(done).toHaveFocus()
      const panel = done.parentElement!
      expect(panel).toHaveTextContent('1 litre of toned milk, every day, on the Lakeside route')
      expect(panel).toHaveTextContent('nothing was sent')
      expect(panel).toHaveTextContent('we would call 98765 43210 to confirm')

      await user.click(within(panel).getByRole('button', { name: 'Change my plan' }))
      expect(screen.getByRole('group', { name: 'Choose your milk' })).toHaveFocus()
      expect(screen.getByRole('radio', { name: /Toned milk/ })).toBeChecked()
    })
  })

  describe('farm visit', () => {
    it('books a weekend visit', async () => {
      const user = await openSubscribe()
      const visit = screen.getByRole('region', { name: 'Visit the farm' })
      const days = within(visit).getAllByRole('radio', { name: /day,/ })
      expect(days).toHaveLength(4)

      await user.click(days[1])
      await user.click(within(visit).getByRole('radio', { name: /9:00 AM/ }))
      await user.selectOptions(within(visit).getByRole('combobox', { name: 'Children' }), '2')
      await user.type(within(visit).getByRole('textbox', { name: 'Your name' }), 'Ravi')
      await user.type(within(visit).getByRole('textbox', { name: 'Mobile number' }), '9876543210')
      await user.click(within(visit).getByRole('button', { name: 'Book my visit' }))

      const done = within(visit).getByRole('heading', { level: 3, name: /^You’re booked for/ })
      expect(done).toHaveFocus()
      expect(done).toHaveTextContent(`${days[1].closest('label')!.textContent} at 9:00 AM`)
      expect(done.parentElement).toHaveTextContent('2 adults and 2 children')
    })

    it('keeps groups to 10 people', async () => {
      const user = await openSubscribe()
      const visit = screen.getByRole('region', { name: 'Visit the farm' })

      await user.selectOptions(within(visit).getByRole('combobox', { name: 'Adults' }), '6')
      await user.selectOptions(within(visit).getByRole('combobox', { name: 'Children' }), '5')
      await user.click(within(visit).getByRole('button', { name: 'Book my visit' }))

      const summary = within(visit).getByRole('group', { name: 'Fix these to book your visit' })
      expect(summary).toHaveTextContent('Groups are up to 10 people')
    })
  })

  describe('contact form', () => {
    it('checks the email address and confirms the message', async () => {
      const user = await openSubscribe()
      const contact = screen.getByRole('region', { name: 'Talk to us' })

      await user.type(within(contact).getByRole('textbox', { name: 'Your name' }), 'Ravi Kumar')
      await user.type(within(contact).getByRole('textbox', { name: 'Email' }), 'ravi@example')
      await user.type(within(contact).getByRole('textbox', { name: 'Message' }), 'Hello')
      await user.click(within(contact).getByRole('button', { name: 'Send message' }))

      const email = within(contact).getByRole('textbox', { name: 'Email' })
      expect(email).toHaveAccessibleDescription('Enter an email address like name@example.com.')

      await user.type(email, '.com')
      await user.click(within(contact).getByRole('button', { name: 'Send message' }))

      const done = within(contact).getByRole('heading', { level: 3, name: 'Thanks, Ravi' })
      expect(done).toHaveFocus()
      expect(done.parentElement).toHaveTextContent('reply to ravi@example.com')
      expect(done.parentElement).toHaveTextContent('your message wasn’t sent')
    })

    it('shows the farm’s phone and email as links', async () => {
      await openSubscribe()
      const contact = screen.getByRole('region', { name: 'Talk to us' })

      expect(within(contact).getByRole('link', { name: '+91 98765 43210' })).toHaveAttribute(
        'href',
        'tel:+919876543210',
      )
      expect(
        within(contact).getByRole('link', { name: 'hello@hundredbells.example' }),
      ).toHaveAttribute('href', 'mailto:hello@hundredbells.example')
    })
  })
})
