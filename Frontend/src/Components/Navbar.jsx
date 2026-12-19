import "./navbar.css"
import { NavLink, useNavigate,useLocation } from "react-router-dom"
import useAuth from "../Hooks/useAuth"
const Navbar = () => {
    const navigate=useNavigate()
    const location=useLocation()
    const openAuth=useAuth()
    const handleLogin=()=>{
        navigate("/login", {state:{background:location}})
    }
    const handleSignUp=()=>{
        navigate("/signin", {state:{background:location}})
    }
    return (
        <nav className="navbar">
            <div className="logo">
                NEXORA
            </div>
            <ul className="nav-links">
                <li><NavLink to={"/Home"}>Home</NavLink></li>
                <li><NavLink to={"/Features"}>Features</NavLink></li>
                <li><NavLink to={"/Dashboard"}>Dashboard</NavLink></li>
                <li><NavLink to={"/Pricing"}>Pricing</NavLink></li>
                <li><NavLink to={"/About"}>About</NavLink></li>
            </ul>
            <div className="auth-buttons">
                <button className="login" onClick={()=>openAuth("/login")}>Login</button>
                <button className="signup" onClick={()=>openAuth("/signin")}>Sign In</button>
            </div>
        </nav>
    )
}

export default Navbar