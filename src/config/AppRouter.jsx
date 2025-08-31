import { Route, Routes } from 'react-router-dom'

import Home from "../pages/Home/Home"
import About from "../pages/About/About"
import Contact from "../pages/ContactUs/Contact"

function AppRouter() {
  return (
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/user/:userId' element={<h1>hello</h1>} />
    </Routes>
  )
}

export default AppRouter

