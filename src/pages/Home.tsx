import { FarmTour } from '@/components/sections/farm-tour/FarmTour'
import { MilkingBoard } from '@/components/sections/home/MilkingBoard'
import { ProductShelf } from '@/components/sections/home/ProductShelf'
import { SubscribeBand } from '@/components/sections/home/SubscribeBand'

export function Home() {
  return (
    <>
      <title>Hundred Bells Dairy | Fresh farm milk at your door by 7 AM</title>
      <FarmTour />
      <MilkingBoard />
      <ProductShelf />
      <SubscribeBand />
    </>
  )
}
