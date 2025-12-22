import { HeroSection } from './hero/HeroSection'
import { Explore } from './explore/Explore'
import ImageSlider from './hero/ImgSlider'

const Homepage = () => {
  return (
    <div>
        <ImageSlider />
        <HeroSection />
        <Explore />
    </div>
  )
}

export default Homepage