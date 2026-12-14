import { useState } from 'react'
import "./App.css"
import Layout from './Components/Layout.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./Components/Home.jsx"
import Features from "./Components/Features.jsx"
import Pricing from "./Components/Pricing.jsx"
import About from "./Components/About.jsx"
import Login from "./AuthComponents/login.jsx"
import SignIn from './AuthComponents/SignIn.jsx'
import Dashboard from './Components/Dashboard.jsx'
import { Toaster } from 'react-hot-toast'
const Work = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "Home",
                element: <Home />
            },
            {
                path: "Features",
                element: <Features />
            },
            {
                path: "Dashboard",
                element: <Dashboard />
            },
            {
                path: "Pricing",
                element: <Pricing />
            },
            {
                path: "About",
                element: <About />
            },
            { path: "login", element: <Login /> },
            { path: "signin", element: <SignIn /> },
        ]
    },
])
const App = () => {
    return (
        <>
            <Toaster position='top-right' />
            <RouterProvider router={Work} />
        </>
    )
}

export default App