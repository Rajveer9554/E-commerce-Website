import React from "react";
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Layout from "./Components/Layout.jsx"
import Home from "./Pages/Home.jsx";
import Shoping from "./Pages/Shoping.jsx";
import GetStarted from "./Pages/Signup.jsx";
import Login from "./Pages/Login.jsx";
import Footer from "./Components/Footer.jsx";


function App() {
  

  return (
    <div>
      <BrowserRouter>
      <Routes>
      <Route path="/" element={<Layout />} />
      <Route index element={<Home />} />
      <Route path="/shoping" element={<Shoping />} />
      <Route path="/signup" element={<GetStarted />} />
      <Route path="/login" element={<Login />} />

      </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  )
}

export default App
