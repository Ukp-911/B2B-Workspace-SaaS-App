import { useState } from 'react'
import "./App.css"
import Navbar from "./Components/navbar.jsx"
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
const App = () => {
    return (
        <div className='outerdiv'>
            <Navbar />
        </div>
    )
}

export default App