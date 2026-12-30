import { NavLink,useLocation } from "react-router-dom"
import "./loginreq.css"

const LoginRequired = () => {
    const location = useLocation()
    return (
        <div className="loginreq-page">
            <div className="loginreq-card">
                <div className="loginreq-icon">🔒</div>
                <h2>You're not logged in</h2>
                <p>Please log in to view this page and access your workspaces.</p>

                <div className="loginreq-actions">
                    <NavLink to="/login" state={{ background: location }}  className="loginreq-btn primary" replace>Login</NavLink>
                    <NavLink to="/signin" state={{background: location}} className="loginreq-btn" replace>Create an account</NavLink>
                </div>
                <NavLink to="/home" className="loginreq-back" replace>← Back to home</NavLink>
            </div>
        </div>
    )
}
export default LoginRequired