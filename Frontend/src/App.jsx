import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Welcome from './Pages/Welcome'
import Register from './Pages/Register'
import Login from './Pages/Login'
import Home from './Pages/Home'
import AboutUs from './Pages/AboutUs'
import Blog from './Pages/Blog'
import Faq from './Pages/Faq'
import Services from './Pages/Services'
import Shop from './Pages/Shop'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/extra' element={<Welcome/>}/>
        {/* <Route path='/register' element={<Register/>}/> */}
        {/* <Route path='/login' element={<Login/>}/> */}
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<AboutUs/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/faq' element={<Faq/>}/>
        <Route path='/service' element={<Services/>}/>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/contact' element={<Contact/>}/>
        
      </Routes>
    </Router>
  )
}

export default App