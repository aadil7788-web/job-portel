import React from 'react'
import Herosection from '../components/home/HeroSection'
import CategorySection from '../components/home/CategorySection'
import FeaturedJobs from '../components/jobs/FeaturedJobs'

const Home = () => {
  return (
    <div>
      <Herosection />
      <CategorySection />
      <FeaturedJobs />
    </div>
  );
}

export default Home

    
