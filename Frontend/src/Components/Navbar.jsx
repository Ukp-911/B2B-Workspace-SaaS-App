import "./navbar.css"
import { NavLink, useNavigate } from "react-router-dom"
const Navbar = () => {
    const navigate=useNavigate()
    const handleLogin=()=>{
        navigate("/login")
    }
    const handleSignUp=()=>{
        navigate("/signup")
    }
    return (
        <nav className="navbar">
            <div className="logo">
                NEXORA
            </div>
            <ul className="nav-links">
                <li><NavLink to={"/dashboard"}>Dashboard</NavLink></li>
                <li><NavLink to={"/Workspaces"}>Workspaces</NavLink></li>
                <li><NavLink to={"/Pricing"}>Pricing</NavLink></li>
            </ul>
            <div className="auth-buttons">
                <button className="login" onClick={handleLogin}>Login</button>
                <button className="signup" onClick={handleSignUp}>Sign Up</button>
            </div>
        </nav>
    )
}

export default Navbar
