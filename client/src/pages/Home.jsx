import React from 'react'
import Herosection from '../components/home/HeroSection'
import CategorySection from '../components/home/CategorySection'
import FeaturedJobs from '../components/jobs/FeaturedJobs'


const Home = () => {
  return (
    <div>
      <Herosection />
     
      <FeaturedJobs />
       <CategorySection />
    </div>
  );
}

export default Home

    
