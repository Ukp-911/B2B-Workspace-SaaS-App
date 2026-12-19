import { useState } from 'react'
import { NavLink, useNavigate,useLocation } from 'react-router-dom'
import "./login.css"
const API_URL = "http://127.0.0.1:8000"
const Login = () => {
    const location=useLocation()
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        const payload = new URLSearchParams({ "username": email, "password": password })
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: payload,
            })
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`)
            }
            else {
                const data = await res.json();
                console.log("logged in", data)
                localStorage.setItem("access_token", data.access_token)
                localStorage.setItem("refresh_token", data.refresh_token)
                navigate("/workspace")
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="login-page">
            <button type="button" className="back-btn" onClick={() => navigate("/Home")}>
                ← Home
            </button>
            <form className="login-card" onSubmit={handleSubmit}>
                <h2>Welcome back</h2>
                <p className="login-sub">Log in to your workspace</p>

                {error && <div className="login-error">{error}</div>}

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="login-footer">
                    No account? <NavLink to="/signin" state={location.state} replace>Sign Up</NavLink>
                </p>
            </form>
        </div>
    )
}
export default Login