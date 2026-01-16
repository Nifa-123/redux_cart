
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import SingleProduct from './pages/SingleProduct'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Header from './components/Header'
import { useState } from 'react'
import Loader from './components/Loader'


function App() {
  const[Loading,setloading]=useState(true)

  setTimeout(()=>{
    setloading(false)
  },2000)

  return (
    <>
    <Header/>
    {Loading ? 
    <Loader/>
  :
  <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/singleproduct' element={<SingleProduct/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/wishlist' element={<Wishlist/>}/>
      </Routes> 
      }
     
    </>
  )
}

export default App
