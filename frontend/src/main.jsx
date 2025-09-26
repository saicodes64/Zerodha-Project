import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from './LandingPage/Navbar.jsx'
import HomePage from './LandingPage/Home/HomePage.jsx'
import SignUp from './LandingPage/Signup/SignUp.jsx'
import About from './LandingPage/About/About.jsx'
import ProductsPage from './LandingPage/Products/ProductsPage.jsx'
import PricingPage from './LandingPage/Pricing/PricingPage.jsx'
import SupportPage from './LandingPage/Support/SupportPage.jsx'
import Footer from './LandingPage/Footer.jsx'
import NotFound from './LandingPage/NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<HomePage/>}></Route>
    <Route path="/signup" element={<SignUp/>}></Route>
    <Route path="/about" element={<About/>}></Route>
    <Route path="/product" element={<ProductsPage/>}></Route>
    <Route path="/pricing" element={<PricingPage/>}></Route>
    <Route path="/support" element={<SupportPage/>}></Route>
    <Route path="/*" element={<NotFound/>}></Route>
  </Routes>
  <Footer/>
  </BrowserRouter>
)
