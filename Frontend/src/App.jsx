import "./App.css"
import Layout from './Components/Layout.jsx'
import { createBrowserRouter, RouterProvider,useLocation,useRoutes } from 'react-router-dom'
import Home from "./Components/Home.jsx"
import Features from "./Components/Features.jsx"
import Pricing from "./Components/Pricing.jsx"
import About from "./Components/About.jsx"
import Login from "./AuthComponents/login.jsx"
import SignIn from './AuthComponents/SignIn.jsx'
import Dashboard from './Components/Dashboard.jsx'
import { Toaster } from 'react-hot-toast'
import AuthModal from "./AuthComponents/AuthModal.jsx"
import Workspace from "./Components/Workspace.jsx"
import ProtectedRoute from "./Auth/ProtectedRoute.jsx"
const Routes = [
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
    {
        path:"/workspace",
        element:
        <ProtectedRoute>
            <Workspace/>
        </ProtectedRoute>
    }
]
const modalRoutes=[
    {
        path:"/login",
        element:<AuthModal><Login/></AuthModal>
    },
    {
        path:"/signin",
        element:<AuthModal><SignIn/></AuthModal>
    }
]

const Root=()=>{
    const location=useLocation()
    const background= location.state?.background
    const page =useRoutes(Routes,background||location);
    const modal=useRoutes(background?modalRoutes:[],location);
    return <>
    {page}{modal}
    </>
}
const Work = createBrowserRouter([{path:"*",element:<Root/>}])
const App = () => {
    return (
        <>
            <Toaster position='top-right' />
            <RouterProvider router={Work} />
        </>
    )
}

export default App