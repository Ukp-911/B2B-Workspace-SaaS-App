import "./SignIn.css"
import { useState } from "react"
import { useNavigate, NavLink, useLocation} from "react-router-dom"
import toast from "react-hot-toast"
const SignIn = () => {
    const location=useLocation()
    const navigate = useNavigate()
    const [username, setusername] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [cnfpassword, setcnfpassword] = useState("")
    const [error, seterror] = useState("")
    const [loading, setloading] = useState(false)
    const handlesubmit = async (e) => {
        e.preventDefault()
        seterror("")
        setloading(true)

        if (username === "" || email === "" || password === "" || cnfpassword === "") {
            seterror("fillup all the fields")
            setloading(false)
            return
        } else if (cnfpassword !== password) {
            seterror("both pswds are not same")
            setloading(false)
            return
        }

        const payload = { "username": username, "email": email, "password": cnfpassword }
        try {
            const res = await fetch("http://localhost:8000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            })

            if (!res.ok) {
                const data = await res.json()
                throw new Error(typeof data.detail === "string" ? data.detail : "Signup failed")
            }
            else {
                toast.success("User created")
                navigate("/login", {replace: true, state:location.state})
            }
        } catch (err) {
            toast.error(err.message)
        } finally {
            setloading(false)
        }
    }
    return (
        <div className="signup-page">
            <button type="button" className="back-btn" onClick={() => navigate("/Home")}>
                ← Home
            </button>
            <form className="signup-card" onSubmit={handlesubmit}>
                <h2>Create your account</h2>
                <p className="signup-sub">Start managing your team's work</p>

                {error && <div className="signup-error">{error}</div>}

                <label htmlFor="username">Username</label>
                <input id="username" type="text" placeholder="Your name" value={username} onChange={(e) => setusername(e.target.value)} />

                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setemail(e.target.value)} />

                <label htmlFor="password">Password</label>
                <input id="password" type="password" placeholder="Create a password" value={password} onChange={(e) => setpassword(e.target.value)} />

                <label htmlFor="confirm">Confirm password</label>
                <input id="confirm" type="password" placeholder="Repeat your password" value={cnfpassword} onChange={(e) => setcnfpassword(e.target.value)} />

                <button type="submit" disabled={loading}>Sign Up</button>

                <p className="signup-footer">
                    Already have an account? 
                    <NavLink to="/login" state={location.state} replace>
                        {loading ? "Signing in .." : "Sign In"}
                    </NavLink>
                </p>
            </form>
        </div>
    )
}
export default SignIn