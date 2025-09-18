import React from 'react'
import JobDetail from './JobDetail'
import JobListing from './JobListing'
import SavedJobs from './SaveJob'
import JobNavbarr from '../components/Navbar'
import CandidateDashboard from './Dashboard'
import JobApplicationForm from '../components/JobApplicationForm'
import HeroSection from '../components/HeroSection'
import HowItWorks from '../components/UseSection'
import ExploreJobSection from '../components/ExploreJobSection'
import SearchHeroSection from '../components/SeekCTA'
import BrandPartners from '../components/BrandPartners'
import CtaSection from '../components/CTA'
import Footer from '../components/Footer'
import Testimonial from '../components/Testimonial'

const Home = () => {
  return (
    <div>
<HeroSection/>
      <BrandPartners/>
      <HowItWorks/>
      <SearchHeroSection/>
      <ExploreJobSection/>
      <Testimonial/>
      <CtaSection/>
    </div>
  )
}

export default Home
