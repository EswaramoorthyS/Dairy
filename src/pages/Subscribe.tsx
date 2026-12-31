import { useState } from 'react'
import { Doorstep, MilkVan } from '@/components/scene'
import { ContactForm } from '@/components/sections/subscribe/ContactForm'
import { PincodeCheck } from '@/components/sections/subscribe/PincodeCheck'
import { PlanPicker } from '@/components/sections/subscribe/PlanPicker'
import { VisitBooking } from '@/components/sections/subscribe/VisitBooking'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { formatPincode } from '@/data/subscribe'
import { useScrollToHash } from '@/hooks/useScrollToHash'
import styles from './Subscribe.module.css'

export function Subscribe() {
  useScrollToHash()
  // Shared by the pincode check and the plan form, so a checked pincode carries down
  const [planPincode, setPlanPincode] = useState('')

  return (
    <>
      <title>Subscribe | Hundred Bells Dairy</title>
      <PageIntro
        title="Get fresh milk every morning"
        lead="Choose your milk, how much and how often. The vans reach your door between 6 and 7 AM."
        art={
          <div className={styles.introArt}>
            <Doorstep className={styles.introDoor} />
            <MilkVan className={styles.introVan} lights />
          </div>
        }
      />

      <Section
        tone="white"
        title="Check we deliver to you"
        lead="Six vans leave the farm at 6 AM. Put in your pincode to see if one passes your door."
      >
        <PincodeCheck onCovered={(pincode) => setPlanPincode(formatPincode(pincode))} />
      </Section>

      <Section
        id="plan"
        title="Build your milk plan"
        lead="Pick your milk, how much and how often. The price beside the form updates as you choose."
      >
        <PlanPicker pincode={planPincode} onPincodeChange={setPlanPincode} />
      </Section>

      <Section
        id="contact"
        tone="night"
        title="Talk to us"
        lead="Questions about deliveries, a new area or selling our milk in your shop? Write to the farm office."
      >
        <ContactForm />
      </Section>

      <Section
        id="visit"
        tone="sky"
        className={styles.toHills}
        title="Visit the farm"
        lead="Meet the herd, hear the bells and see where your milk comes from. Visits are free, on weekend mornings."
      >
        <VisitBooking />
      </Section>
    </>
  )
}
