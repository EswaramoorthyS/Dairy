import { useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Button } from '@/components/ui/Button'
import { ErrorSummary } from '@/components/ui/ErrorSummary'
import { Field } from '@/components/ui/Field'
import { site } from '@/data/site'
import {
  contactErrors,
  contactTopics,
  MAX_MESSAGE,
  type ContactDetails,
  type FormErrors,
} from '@/data/subscribe'
import forms from './forms.module.css'
import styles from './ContactForm.module.css'

const fieldIds: Record<keyof ContactDetails, string> = {
  name: 'contact-name',
  email: 'contact-email',
  topic: 'contact-topic',
  message: 'contact-message',
}

const emptyMessage: ContactDetails = {
  name: '',
  email: '',
  topic: contactTopics[0].id,
  message: '',
}

/** The contact form, with the farm's phone, email and address beside it. Demo only. */
export function ContactForm() {
  const [details, setDetails] = useState<ContactDetails>(emptyMessage)
  const [errors, setErrors] = useState<FormErrors<keyof ContactDetails>>({})
  const [sent, setSent] = useState(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const { contact } = site

  function edit(key: keyof ContactDetails, value: string) {
    setDetails((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = contactErrors(details)
    if (Object.keys(found).length > 0) {
      flushSync(() => setErrors(found))
      summaryRef.current?.focus()
      return
    }
    flushSync(() => setSent(true))
    doneRef.current?.focus()
  }

  function writeAnother() {
    flushSync(() => {
      setDetails(emptyMessage)
      setSent(false)
    })
    document.getElementById(fieldIds.name)?.focus()
  }

  const errorList = (Object.keys(fieldIds) as Array<keyof ContactDetails>)
    .filter((key) => errors[key])
    .map((key) => ({ id: fieldIds[key], message: errors[key] as string }))
  const firstName = details.name.trim().split(/\s+/)[0]

  return (
    <div className={styles.contact}>
      <div className={styles.ways}>
        <div>
          <h3 className={styles.wayTitle}>Call or message</h3>
          <p>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
          </p>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <p className={styles.muted}>We answer from 6 AM to 8 PM, every day.</p>
        </div>
        <div>
          <h3 className={styles.wayTitle}>Come to the farm</h3>
          <address className={styles.address}>
            {contact.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <p className={styles.muted}>{contact.shopHours}.</p>
          <p className={styles.muted}>{contact.visitHours}.</p>
        </div>
      </div>

      {sent ? (
        <div className={forms.done}>
          <h3 ref={doneRef} tabIndex={-1} className={forms.doneTitle}>
            Thanks, {firstName}
          </h3>
          <p>
            On the real site, your message would go to the farm office and we’d reply to{' '}
            {details.email.trim()} within a day.
          </p>
          <p className={forms.doneNote}>This is a demo site, so your message wasn’t sent.</p>
          <Button onClick={writeAnother}>Write another message</Button>
        </div>
      ) : (
        <form className={`${forms.card} ${styles.form}`} onSubmit={handleSubmit} noValidate>
          <ErrorSummary
            ref={summaryRef}
            title="Fix these to send your message"
            errors={errorList}
          />
          <div className={forms.pair}>
            <Field id={fieldIds.name} label="Your name" error={errors.name}>
              {(control) => (
                <input
                  {...control}
                  name="name"
                  required
                  autoComplete="name"
                  value={details.name}
                  onChange={(event) => edit('name', event.target.value)}
                />
              )}
            </Field>
            <Field id={fieldIds.email} label="Email" error={errors.email}>
              {(control) => (
                <input
                  {...control}
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={details.email}
                  onChange={(event) => edit('email', event.target.value)}
                />
              )}
            </Field>
          </div>
          <Field id={fieldIds.topic} label="What is it about?" error={errors.topic}>
            {(control) => (
              <select
                {...control}
                name="topic"
                value={details.topic}
                onChange={(event) => edit('topic', event.target.value)}
              >
                {contactTopics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field
            id={fieldIds.message}
            label="Message"
            hint={`Up to ${MAX_MESSAGE.toLocaleString('en-IN')} characters.`}
            error={errors.message}
          >
            {(control) => (
              <textarea
                {...control}
                name="message"
                required
                rows={5}
                value={details.message}
                onChange={(event) => edit('message', event.target.value)}
              />
            )}
          </Field>
          <div className={forms.actions}>
            <Button type="submit" variant="brass">
              Send message
            </Button>
            <p className={forms.demo}>Demo site: nothing is sent.</p>
          </div>
        </form>
      )}
    </div>
  )
}
