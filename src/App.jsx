import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'
import AppRouter from './config/AppRouter'

function App() {


  return (
   <BrowserRouter>
   <Navbar/>
   <AppRouter/>
   <Footer/>
   
   </BrowserRouter>
  )
}

export default App
