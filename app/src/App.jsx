import React from 'react'
import Navigation from './component/navi'
import Footer from './component/footer'
import Home from './pages/Home'
import { BrowserRouter as Router ,Routes , Route } from 'react-router-dom'
import Tech from './pages/Technician'
import About from './pages/About'
import Cont from './pages/Contact'
import Login from './pages/Login'


import './App.css'

function App() {


  return (
    <>
        <Router>
     <div className="d-flex flex-column min-vh-100">
      
      <Navigation />

      <main className="flex-fill">

        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/technician' element={<Tech />}></Route>
           <Route path='/about' element={<About />}></Route>
            <Route path='/contact' element={<Cont />}></Route>
           <Route path='/login/*' element={<Login />} />
           
            
        </Routes>
      
      </main>

      <Footer />

    </div>
    </Router>
    </>
  )
}

export default App
