import { Route, Routes } from 'react-router-dom'
import './App.css'
import Product from './pages/Product'
import Cart from './pages/Cart'
import View from './pages/View'
import Pnf from './pages/Pnf'
import Wishlist from './pages/Wishlist'



function App() {
 

  return (
    <>
      <Routes>
        <Route path='/' element={<Product/>}/>
        <Route path="/products" element={<Product />} />
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/product/:id' element={<View/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
        <Route path='/pnf' element={<Pnf/>}/>
      </Routes>
    </>
  )
}

export default App
