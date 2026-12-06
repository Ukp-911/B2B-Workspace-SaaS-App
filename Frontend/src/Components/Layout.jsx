import React from 'react'
import Navbar from "./Navbar.jsx"
import { Outlet } from 'react-router-dom'
import "./Layout.css"
import Footer from "./Footer.jsx"
const Layout = () => {
    return (
        <>
            <div className='nav'>
                <Navbar />
            </div>
            <div className="midpart">
                <Outlet/>
            </div>
            <Footer/>
        </>
    )
}

export default Layout
