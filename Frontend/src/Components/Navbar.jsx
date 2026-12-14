import "./navbar.css"
import { NavLink, useNavigate } from "react-router-dom"
const Navbar = () => {
    const navigate=useNavigate()
    const handleLogin=()=>{
        navigate("/login")
    }
    const handleSignUp=()=>{
        navigate("/signin")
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
                <button className="login" onClick={handleLogin}>Login</button>
                <button className="signup" onClick={handleSignUp}>Sign Up</button>
            </div>
        </nav>
    )
}

export default Navbar