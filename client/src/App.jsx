import React from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import JobNavbarr from './components/Navbar'
import Footer from './components/Footer'
import JobListing from './pages/JobListing'
import JobDetail from './pages/JobDetail'
import SavedJobs from './pages/SaveJob'
import CandidateDashboard from './pages/Dashboard'

const App = () => {
  return (

      <>
      
      <JobNavbarr/>   
      <BrowserRouter>
      <Routes>
     
        <Route path='/' element={<Home/>}/>
        <Route path='/jobs' element={<JobListing/>}/>
        <Route path='/job/:id' element={<JobDetail/>}/>
        <Route path='/save' element={<SavedJobs/>}/>
        <Route path='/dashboard' element={<CandidateDashboard/>}/>
      </Routes>
      
      </BrowserRouter>
      <Footer/>
</>
  )
}

export default App
