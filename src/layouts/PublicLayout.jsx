import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../pages/public/Navbar.jsx'
import Footer from '../pages/public/Footer.jsx'

const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col ">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default PublicLayout
