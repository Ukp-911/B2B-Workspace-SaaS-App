import "./Footer.css"
import { NavLink } from "react-router-dom"
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-brand">
                    <div className="footer-logo">NEXORA</div>
                    <p>Task management for teams. Organise work, assign roles, and ship together.</p>
                </div>

                <div className="footer-column">
                    <h4>Product</h4>
                    <NavLink to="/features">Features</NavLink>
                    <NavLink to="/pricing">Pricing</NavLink>
                </div>

                <div className="footer-column">
                    <h4>Company</h4>
                    <NavLink to="/about">About</NavLink>
                </div>

                <div className="footer-column">
                    <h4>Account</h4>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/signup">Sign Up</NavLink>
                </div>
            </div>

            <div className="footer-bottom">
                © {new Date().getFullYear()} NEXORA. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer