import React from 'react'
import { BrowserRouter,Route,Routes } from "react-router-dom";
import About from './About'
import Profile from './Profile'

import Navbar from './Navbar';
import Product from './Product';
import ProfileDetails from './ProfileDetails';
import { ProductProvider } from './ProductContext';
function App() {
 
  return (
    <div>
      <ProductProvider>
      <BrowserRouter>

      <Navbar/>
      <Routes>

        <Route path='/about'element={<About/>}/>
    
        <Route path='/profile'element={<Profile/>}/>
      
        <Route path='/product'element={<Product/>}/>
        <Route path='/product/:id'element={<ProfileDetails/>}/>

      </Routes>
      </BrowserRouter>
      </ProductProvider>
    </div>
  )
}

export default App