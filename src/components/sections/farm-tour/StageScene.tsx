import { useTransform, type MotionValue } from 'motion/react'
import {
  Barn,
  Cow,
  DairyPlant,
  Doorstep,
  FeedTrough,
  FeedTruck,
  GrassTuft,
  HayBale,
  MilkCan,
  MilkingHall,
  MilkingStall,
  MilkVan,
  PackingLine,
  Pond,
  TownStreet,
  Tree,
  Vet,
  WindTurbine,
  Worker,
} from '@/components/scene'
import type { TourStageId } from '@/data/tour'
import { Place } from './Place'
import styles from './FarmTour.module.css'

type SceneProps = {
  /** Tour position: 0 when the first stage is centred, 1 for the second, and so on */
  position: MotionValue<number>
  /** Stage width in px, for scroll-driven movement inside a stage (0 = no movement) */
  stageWidth: MotionValue<number>
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/** One cow and her milking machine, lined up so the teat cups sit at the udder. */
function Tufts({ spots }: { spots: Array<[left: number, bottom: number]> }) {
  return spots.map(([left, bottom], index) => (
    <Place key={`${left}-${bottom}`} left={left} bottom={bottom} height={3.2} z={2}>
      <GrassTuft delay={index * 0.7} />
    </Place>
  ))
}

/** 4:00 AM: the herd walks past the shed towards the milking hall. */
function Bells({ position, stageWidth }: SceneProps) {
  const walk = useTransform(
    () => (clamp(position.get(), -0.6, 0.8) + 0.6) * stageWidth.get() * 0.18,
  )
  return (
    <>
      <Place left={50} bottom={21} height={46}>
        <Barn />
      </Place>
      <Place left={89} bottom={21} height={30}>
        <Tree delay={1} />
      </Place>
      <Place left={45} bottom={20} height={6} z={2}>
        <HayBale />
      </Place>
      <Place left={0} bottom={7} height={17} z={3} x={walk}>
        <Cow coat="holstein" bell walking />
      </Place>
      <Place left={17} bottom={9} height={16} z={3} x={walk}>
        <Cow coat="sahiwal" bell walking delay={0.4} />
      </Place>
      <Place left={34} bottom={6} height={17} z={3} x={walk}>
        <Cow coat="jersey" bell walking delay={0.8} />
      </Place>
      <Place left={51} bottom={5} height={18} z={3} x={walk}>
        <Worker carry="can" walking skin={1} delay={0.3} />
      </Place>
      <Tufts
        spots={[
          [8, 2],
          [26, 3],
          [62, 4],
          [78, 12],
          [92, 6],
        ]}
      />
    </>
  )
}

/** 4:30 AM: cows in the milking hall, the vet doing the morning health round. */
function Milking() {
  return (
    <>
      <Place left={4} bottom={20} height={52}>
        <MilkingHall />
      </Place>
      {(['holstein', 'jersey', 'sahiwal'] as const).map((coat, index) => (
        <Place key={coat} left={9 + index * 20} bottom={21} height={23} z={2}>
          <MilkingStall className={styles.stall} coat={coat} delay={index * 0.9} />
        </Place>
      ))}
      <Place left={74} bottom={6} height={19} z={3}>
        <Vet walking delay={0.2} />
      </Place>
      <Place left={86} bottom={7} height={18} z={3}>
        <Worker skin={3} />
      </Place>
      <Tufts
        spots={[
          [12, 3],
          [40, 2],
          [60, 5],
          [94, 3],
        ]}
      />
    </>
  )
}

/** 5:00 AM: chilled in the silos, tested and packed. */
function Chilling() {
  return (
    <>
      <Place left={6} bottom={20} height={54}>
        <DairyPlant />
      </Place>
      <Place left={50} bottom={6} height={12} z={3}>
        <PackingLine />
      </Place>
      {[33, 36.5, 40].map((left, index) => (
        <Place key={left} left={left} bottom={6} height={9} z={3}>
          <MilkCan delay={index} />
        </Place>
      ))}
      <Place left={80} bottom={6} height={19} z={3}>
        <Worker carry="can" walking skin={2} delay={0.6} />
      </Place>
      <Tufts
        spots={[
          [4, 3],
          [24, 2],
          [70, 4],
          [92, 9],
        ]}
      />
    </>
  )
}

/** 5:30 AM: the herd out at pasture, with the pond, feed and wind turbines. */
function Grazing() {
  const farHerd: Array<
    [left: number, pose: 'stand' | 'graze', coat: 'holstein' | 'jersey' | 'sahiwal']
  > = [
    [27, 'graze', 'holstein'],
    [32, 'stand', 'jersey'],
    [37, 'graze', 'sahiwal'],
    [44, 'graze', 'holstein'],
    [50, 'stand', 'holstein'],
    [55, 'graze', 'jersey'],
    [61, 'graze', 'sahiwal'],
  ]
  return (
    <>
      <Place left={5} bottom={22} height={56}>
        <WindTurbine />
      </Place>
      <Place left={15} bottom={22} height={44}>
        <WindTurbine delay={2.3} />
      </Place>
      {farHerd.map(([left, pose, coat], index) => (
        <Place key={left} left={left} bottom={22.5} height={7}>
          <Cow coat={coat} pose={pose} bell flip={index % 3 === 0} delay={index * 0.6} />
        </Place>
      ))}
      <Place left={72} bottom={21} height={34}>
        <Tree delay={2} />
      </Place>
      <Place left={82} bottom={21} height={14}>
        <FeedTruck />
      </Place>
      <Place left={40} bottom={7} height={16} z={2}>
        <Pond />
      </Place>
      <Place left={66} bottom={21} height={5}>
        <HayBale />
      </Place>
      <Place left={4} bottom={5} height={19} z={3}>
        <Cow coat="holstein" pose="graze" bell delay={0.3} />
      </Place>
      <Place left={22} bottom={10} height={16} z={3}>
        <Cow coat="jersey" pose="graze" bell flip delay={1.2} />
      </Place>
      <Place left={58} bottom={5} height={7} z={3}>
        <FeedTrough />
      </Place>
      <Place left={72} bottom={4} height={19} z={3}>
        <Cow coat="sahiwal" bell flip delay={0.8} />
      </Place>
      <Place left={86} bottom={6} height={19} z={3}>
        <Worker carry="pitchfork" skin={1} />
      </Place>
      <Tufts
        spots={[
          [16, 3],
          [34, 4],
          [68, 12],
          [96, 3],
        ]}
      />
    </>
  )
}

/** 6:00 AM: the vans drive out along the road to the city. */
function Vans({ position, stageWidth }: SceneProps) {
  const drive = useTransform(() => clamp(position.get() - 3.4, 0, 1) * stageWidth.get() * 0.3)
  return (
    <>
      {[8, 30, 54, 80].map((left, index) => (
        <Place key={left} left={left} bottom={21} height={24 + (index % 2) * 6}>
          <Tree delay={index * 1.3} />
        </Place>
      ))}
      {[2, 30, 58].map((left, index) => (
        <Place key={left} left={left} bottom={5} height={15} z={3} x={drive}>
          <MilkVan moving lights delay={index * 0.2} />
        </Place>
      ))}
    </>
  )
}

/** 6:30 AM: the vans reach the town as the corner shop opens. */
function City({ position, stageWidth }: SceneProps) {
  const drive = useTransform(() => clamp(position.get() - 4.4, 0, 1.2) * stageWidth.get() * 0.25)
  return (
    <>
      <Place left={6} bottom={20} height={50}>
        <TownStreet />
      </Place>
      <Place left={84} bottom={21} height={28}>
        <Tree delay={0.8} />
      </Place>
      <Place left={47} bottom={19} height={16} z={2}>
        <Worker skin={3} delay={0.4} />
      </Place>
      {[4, 40].map((left, index) => (
        <Place key={left} left={left} bottom={5} height={15} z={3} x={drive}>
          <MilkVan moving lights delay={index * 0.3} />
        </Place>
      ))}
    </>
  )
}

/** 7:00 AM: milk on the doorstep, the van heading off to the next street. */
function Door({ position, stageWidth }: SceneProps) {
  const away = useTransform(() => clamp(position.get() - 5.6, 0, 0.6) * stageWidth.get() * 0.5)
  return (
    <>
      <Place left={4} bottom={21} height={30}>
        <Tree delay={0.5} />
      </Place>
      <Place left={24} bottom={19} height={58} z={2}>
        <Doorstep />
      </Place>
      <Place left={56} bottom={16} height={18} z={3}>
        <Worker walking skin={2} delay={0.5} />
      </Place>
      <Place left={66} bottom={5} height={15} z={3} x={away}>
        <MilkVan moving />
      </Place>
      <Tufts
        spots={[
          [18, 16],
          [62, 17],
          [90, 18],
        ]}
      />
    </>
  )
}

/** The drawings for one tour stage, positioned inside a full-size stage box. */
export function StageScene({ id, ...props }: SceneProps & { id: TourStageId }) {
  switch (id) {
    case 'bells':
      return <Bells {...props} />
    case 'milking':
      return <Milking />
    case 'chilling':
      return <Chilling />
    case 'grazing':
      return <Grazing />
    case 'vans':
      return <Vans {...props} />
    case 'city':
      return <City {...props} />
    case 'door':
      return <Door {...props} />
  }
}
