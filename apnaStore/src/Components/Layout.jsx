import React from 'react'
import Header from './Header.jsx'
import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'
function Layout() {
  return (
    <div>
      <div>
      <Header />
      </div>
      <div>
        <Outlet />
      </div>
      <div>
       <Footer />
      </div>
    </div>
  )
}

export default Layout
