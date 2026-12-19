import { NavLink } from "react-router-dom"
import "./loginreq.css"

const LoginRequired = () => {
    return (
        <div className="loginreq-page">
            <div className="loginreq-card">
                <div className="loginreq-icon">🔒</div>
                <h2>You're not logged in</h2>
                <p>Please log in to view this page and access your workspaces.</p>

                <div className="loginreq-actions">
                    <NavLink to="/login" className="loginreq-btn primary">Login</NavLink>
                    <NavLink to="/signin" className="loginreq-btn">Create an account</NavLink>
                </div>

                <NavLink to="/home" className="loginreq-back">← Back to home</NavLink>
            </div>
        </div>
    )
}

export default LoginRequired