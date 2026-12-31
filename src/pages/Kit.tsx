import type { ReactNode } from 'react'
import { Barn, DairyPlant, WindTurbine } from '@/components/scene/Buildings'
import { Cow } from '@/components/scene/Cow'
import { DairyPack, type DairyKind } from '@/components/scene/Dairy'
import { FeedTrough, GrassTuft, HayBale, Pond, Tree } from '@/components/scene/Nature'
import { Vet, Worker } from '@/components/scene/People'
import { MilkCan, MilkPacket } from '@/components/scene/Milk'
import { MilkingMachine } from '@/components/scene/MilkingMachine'
import { Doorstep, MilkingHall, PackingLine, TownStreet } from '@/components/scene/Places'
import { BulkTank, LabBench } from '@/components/scene/Plant'
import { FeedTruck, MilkVan } from '@/components/scene/Vehicles'
import { Container } from '@/components/ui/Container'
import { useAnimationsPaused } from '@/hooks/useAnimationsPaused'
import styles from './Kit.module.css'

/**
 * Dev-only page (/kit) for reviewing the farm illustrations one by one.
 * It is not linked from the site and is left out of production builds.
 */
type KitItem = {
  name: string
  props: string
  render: () => ReactNode
  wide?: boolean
}

type KitGroup = {
  title: string
  items: KitItem[]
}

const dairyKinds: DairyKind[] = [
  'curd',
  'paneer',
  'ghee',
  'butter',
  'buttermilk',
  'cheese',
  'ice-cream',
]

const groups: KitGroup[] = [
  {
    title: 'Cows',
    items: [
      {
        name: 'Cow',
        props: 'coat="holstein" bell',
        render: () => <Cow coat="holstein" bell />,
      },
      {
        name: 'Cow',
        props: 'coat="jersey" pose="graze" bell',
        render: () => <Cow coat="jersey" pose="graze" bell delay={0.7} />,
      },
      {
        name: 'Cow',
        props: 'coat="sahiwal" walking bell',
        render: () => <Cow coat="sahiwal" walking bell delay={0.3} />,
      },
      {
        name: 'Cow',
        props: 'coat="holstein" pose="graze" flip',
        render: () => <Cow coat="holstein" pose="graze" flip delay={1.1} />,
      },
    ],
  },
  {
    title: 'People',
    items: [
      { name: 'Worker', props: 'walking', render: () => <Worker walking skin={1} /> },
      {
        name: 'Worker',
        props: 'carry="can" walking',
        render: () => <Worker carry="can" walking delay={0.2} />,
      },
      {
        name: 'Worker',
        props: 'carry="pitchfork"',
        render: () => <Worker carry="pitchfork" skin={3} />,
      },
      { name: 'Vet', props: 'default', render: () => <Vet /> },
      { name: 'Vet', props: 'walking', render: () => <Vet walking skin={2} delay={0.4} /> },
    ],
  },
  {
    title: 'Vehicles',
    items: [
      {
        name: 'MilkVan',
        props: 'moving lights',
        render: () => <MilkVan moving lights />,
        wide: true,
      },
      { name: 'MilkVan', props: 'default (parked)', render: () => <MilkVan />, wide: true },
      { name: 'FeedTruck', props: 'moving', render: () => <FeedTruck moving />, wide: true },
    ],
  },
  {
    title: 'Milking and products',
    items: [
      { name: 'MilkingMachine', props: 'default', render: () => <MilkingMachine /> },
      { name: 'MilkCan', props: 'default', render: () => <MilkCan className={styles.small} /> },
      {
        name: 'MilkPacket',
        props: 'variant="full-cream" float',
        render: () => <MilkPacket variant="full-cream" float className={styles.packet} />,
      },
      {
        name: 'MilkPacket',
        props: 'variant="toned" float',
        render: () => <MilkPacket variant="toned" float delay={0.8} className={styles.packet} />,
      },
      {
        name: 'MilkPacket',
        props: 'variant="a2" volume="1 litre"',
        render: () => <MilkPacket variant="a2" volume="1 litre" className={styles.packet} />,
      },
      {
        name: 'MilkPacket',
        props: 'variant="skimmed"',
        render: () => <MilkPacket variant="skimmed" className={styles.packet} />,
      },
    ],
  },
  {
    title: 'Dairy products',
    items: dairyKinds.map((kind) => ({
      name: 'DairyPack',
      props: `kind="${kind}"`,
      render: () => <DairyPack kind={kind} className={styles.packet} />,
    })),
  },
  {
    title: 'Buildings and land',
    items: [
      { name: 'Barn', props: 'default', render: () => <Barn />, wide: true },
      { name: 'MilkingHall', props: 'default', render: () => <MilkingHall />, wide: true },
      { name: 'DairyPlant', props: 'default', render: () => <DairyPlant />, wide: true },
      { name: 'PackingLine', props: 'default', render: () => <PackingLine />, wide: true },
      { name: 'BulkTank', props: 'default', render: () => <BulkTank />, wide: true },
      { name: 'LabBench', props: 'default', render: () => <LabBench />, wide: true },
      { name: 'Doorstep', props: 'default', render: () => <Doorstep /> },
      { name: 'TownStreet', props: 'default', render: () => <TownStreet />, wide: true },
      { name: 'WindTurbine', props: 'default', render: () => <WindTurbine /> },
      { name: 'Pond', props: 'default', render: () => <Pond />, wide: true },
      { name: 'Tree', props: 'default', render: () => <Tree /> },
      { name: 'HayBale', props: 'default', render: () => <HayBale className={styles.medium} /> },
      {
        name: 'FeedTrough',
        props: 'default',
        render: () => <FeedTrough className={styles.wideItem} />,
      },
      {
        name: 'GrassTuft',
        props: 'default',
        render: () => <GrassTuft className={styles.medium} />,
      },
    ],
  },
]

export function Kit() {
  // The same site-wide setting as the footer button, kept handy at the top for reviews
  const [paused, setPaused] = useAnimationsPaused()

  return (
    <>
      <title>Illustration kit | Hundred Bells Dairy</title>
      <Container className={styles.page}>
        <div className={styles.top}>
          <div>
            <h1 className={styles.title}>Illustration kit</h1>
            <p className={styles.note}>
              Every animated farm drawing, for review. This page only exists in development.
            </p>
          </div>
          <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)}>
            {paused ? 'Play animations' : 'Pause animations'}
          </button>
        </div>

        {groups.map((group) => (
          <section key={group.title} className={styles.group}>
            <h2 className={styles.groupTitle}>{group.title}</h2>
            <div className={styles.grid}>
              {group.items.map((item) => (
                <figure key={`${item.name}-${item.props}`} className={styles.cell}>
                  <div className={[styles.stage, item.wide ? styles.wide : ''].join(' ')}>
                    {item.render()}
                  </div>
                  <figcaption className={styles.caption}>
                    <strong>{item.name}</strong>
                    <code>{item.props || 'default'}</code>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  )
}
