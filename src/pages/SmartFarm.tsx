import { Cow, WindTurbine } from '@/components/scene'
import { SubscribeBand } from '@/components/sections/home/SubscribeBand'
import { CowMonitor } from '@/components/sections/smart/CowMonitor'
import { FarmLoop } from '@/components/sections/smart/FarmLoop'
import { SensorMilking } from '@/components/sections/smart/SensorMilking'
import { SmartBell } from '@/components/sections/smart/SmartBell'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import styles from './SmartFarm.module.css'

export function SmartFarm() {
  return (
    <>
      <title>Smart farm | Hundred Bells Dairy</title>
      <PageIntro
        title="Every bell is also a sensor"
        lead="Each cow’s collar tracks how she eats, walks and rests, and tells our vet when something changes."
        art={
          <div className={styles.introArt}>
            <WindTurbine className={styles.introTurbine} />
            <Cow className={styles.introCow} coat="holstein" bell />
            <WindTurbine className={styles.introTurbineSmall} delay={-1.3} />
          </div>
        }
      />

      <Section
        tone="night"
        title="Inside the smart bell"
        lead="Every cow wears a leather collar with a brass bell and a small sensor pod. This is what each part does."
      >
        <SmartBell />
      </Section>

      <Section
        title="What the collars saw last night"
        lead="Readings from three of our cows. Moti’s collar noticed a change hours before anyone could have seen it."
      >
        <CowMonitor />
      </Section>

      <Section
        tone="white"
        title="Milking that knows each cow"
        lead="The milking stalls read each cow’s collar and check her milk as it flows."
      >
        <SensorMilking />
      </Section>

      <Section
        tone="pasture"
        title="Sun, dung and water go round"
        lead="The farm runs as a loop, so very little comes in from outside and almost nothing goes to waste."
      >
        <FarmLoop />
      </Section>

      <SubscribeBand />
    </>
  )
}
