import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Navbar from './component/Navbar/Navbar'
import Home from './pages/Home/Home'
import Coin from './pages/Coin/Coin'
import Footer from './component/Footer/Footer'
import CoinContextProvider from './context/CoinContext'
const App = () => {
  return (
   <CoinContextProvider>
     <div className='app'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/coin/:coinId' element={<Coin/>}></Route>
      </Routes>
      <Footer/>
    </div>
   </CoinContextProvider>
  )
}

export default App
