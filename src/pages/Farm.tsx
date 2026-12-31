import { Barn, Cow, Tree } from '@/components/scene'
import { CareRoutine } from '@/components/sections/farm/CareRoutine'
import { FarmMap } from '@/components/sections/farm/FarmMap'
import { FarmTeam } from '@/components/sections/farm/FarmTeam'
import { FarmYear } from '@/components/sections/farm/FarmYear'
import { HerdPasture } from '@/components/sections/farm/HerdPasture'
import { LandUse } from '@/components/sections/farm/LandUse'
import { SubscribeBand } from '@/components/sections/home/SubscribeBand'
import { PageIntro } from '@/components/ui/PageIntro'
import { Section } from '@/components/ui/Section'
import { breeds } from '@/data/farm'
import { site } from '@/data/site'
import styles from './Farm.module.css'

export function Farm() {
  const breedList = breeds.map((breed) => `${breed.count} ${breed.name}s`)

  return (
    <>
      <title>The farm | Hundred Bells Dairy</title>
      <PageIntro
        title="One farm, 40 acres, 120 cows"
        lead="Barns, fodder fields, two ponds and the milking hall all sit on the same land, so milk never travels far before it is chilled."
        art={
          <div className={styles.introArt}>
            <Tree className={styles.introTree} />
            <Barn className={styles.introBarn} />
            <Cow className={styles.introCow} coat="jersey" pose="graze" bell flip />
          </div>
        }
      />

      <Section
        title="The land from above"
        lead="Choose a place on the map to see what happens there."
      >
        <FarmMap />
      </Section>

      <Section
        title="Meet the herd"
        tone="sky"
        lead={`120 cows of three breeds: ${breedList[0]}, ${breedList[1]} and ${breedList[2]}. Every one has a name. Choose a cow to meet her.`}
      >
        <HerdPasture />
      </Section>

      <Section
        title="The people who run the farm"
        tone="white"
        lead="Fourteen people work here, most of them from the village down the road."
      >
        <FarmTeam />
      </Section>

      <Section
        title={`How we use the ${site.facts.acres} acres`}
        tone="meadow"
        lead="More than half the land grows the herd’s food. The rest is grass, water, sun and shade."
      >
        <LandUse />
      </Section>

      <Section
        title="A day for the herd"
        lead="The same routine every day, because cows like to know what comes next."
      >
        <CareRoutine />
      </Section>

      <Section
        title="The farm through the year"
        tone="sky"
        lead="The seasons change the work on the land, and a little of what ends up in your glass."
      >
        <FarmYear />
      </Section>

      <SubscribeBand />
    </>
  )
}
