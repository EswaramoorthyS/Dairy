import { DairyPlant, MilkVan } from '@/components/scene'
import { SubscribeBand } from '@/components/sections/home/SubscribeBand'
import { Journey } from '@/components/sections/journey/Journey'
import { TraceYourPack } from '@/components/sections/journey/TraceYourPack'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { useScrollToHash } from '@/hooks/useScrollToHash'
import styles from './FarmToDoor.module.css'

export function FarmToDoor() {
  useScrollToHash()

  return (
    <>
      <title>Farm to door | Hundred Bells Dairy</title>
      <PageIntro
        title="From the cow to your door in under three hours"
        lead="Follow one morning’s milk through feeding, milking, chilling, testing, packing and delivery."
        art={
          <div className={styles.introArt}>
            <DairyPlant className={styles.introPlant} />
            <MilkVan className={styles.introVan} lights />
          </div>
        }
      />

      <Section
        title="Six steps, one morning"
        lead="Scroll down the page and the van drives along with you."
      >
        <Journey />
      </Section>

      <Section
        id="trace"
        tone="night"
        title="Trace your pack"
        lead="Every pouch carries a batch code. Type it here to see which shed your milk came from, and when it was milked, tested and packed."
      >
        <TraceYourPack />
      </Section>

      <SubscribeBand />
    </>
  )
}
