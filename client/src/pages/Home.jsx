import React from 'react'
import Herosection from '../components/home/HeroSection'
import CategorySection from '../components/home/CategorySection'
import FeaturedJobs from '../components/jobs/FeaturedJobs'
import useGetAllJobs from '../hooks/useGetAllJobs'


const Home = () => {
  useGetAllJobs();
  return (
    <div>
      <Herosection />
     
      <FeaturedJobs />
       <CategorySection />
    </div>
  );
}

export default Home

    
