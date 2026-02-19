import React from 'react'
import Slider from '../components/Slider'
import BromoBaners from '../components/BromoBaners'
import OurCatigories from '../components/OurCatigories'
import DealsBanner from '../components/DealsBanner'
import FeatureProducts from '../components/FeatureProducts'
import Newsletter from '../components/Newsletter'

export default function HomeScreen() {
  return <>
      <Slider/>
      <BromoBaners/>
      <OurCatigories/>
      <DealsBanner/>
      <FeatureProducts/>
      <Newsletter/>
  </>
}
