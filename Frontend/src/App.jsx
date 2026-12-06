import { useState } from 'react'
import "./App.css"
import Layout from './Components/Layout.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./Components/Home.jsx"
import Features from "./Components/Features.jsx"
import Pricing from "./Components/Pricing.jsx"
import About from "./Components/About.jsx"
const Work = createBrowserRouter([
        {
            path:"/",
            element: <Layout/>,
            children:[
                {
                    index: true,
                    path: "Home",
                    element:<Home/>
                },
                {
                    path: "Features",
                    element:<Features/>
                },
                {
                    path: "Pricing",
                    element:<Pricing/>
                },
                {
                    path:"About",
                    element:<About/>
                }
            ]
        }
    ])
const App = () => {
    return (
        <>
            <RouterProvider router={Work}/>
        </>
    )
}

export default App