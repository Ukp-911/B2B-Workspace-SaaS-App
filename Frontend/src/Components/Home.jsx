import { NavLink,useLocation } from "react-router-dom"
import "./Home.css"

const features = [
    { icon: "🏢", title: "Workspaces", text: "Give every team its own workspace. Each workspace's data stays isolated from the others." },
    { icon: "🔐", title: "Role-based access", text: "Admin, member and viewer roles, enforced on the server and not just hidden in the UI." },
    { icon: "✅", title: "Task tracking", text: "Create tasks, track their status, and always see who created what." },
    { icon: "🔑", title: "Secure by design", text: "Argon2-hashed passwords with short-lived JWT access tokens and refresh tokens." },
]

const steps = [
    { title: "Create a workspace", text: "Sign up and set up a workspace for your team in seconds." },
    { title: "Invite your team", text: "Add members and give each person the right role." },
    { title: "Plan and ship", text: "Organise tasks together and keep everyone on the same page." },
]

const board = [
    { title: "To Do", cards: ["Design login page", "Write API docs"] },
    { title: "In Progress", cards: ["Fix payment bug", "Org switcher"] },
    { title: "Done", cards: ["JWT authentication", "Role permissions"] },
]

const Home = () => {
    const location= useLocation()
    return (
        <div className="home">
            <section className="hero">
                <span className="hero-badge">Workspace for teams</span>
                <h1>
                    Organise work.<br />
                    <span className="gradient-text">Ship together.</span>
                </h1>
                <p className="hero-sub">
                    CoLab gives every team a secure workspace with roles, permissions
                    and task tracking, so everyone knows what to do next.
                </p>
                <div className="hero-actions">
                    <NavLink to="/signin" state={{background:location}} className="btn btn-primary" replace>Get started free</NavLink>
                    <NavLink to="/features" className="btn btn-ghost">See features</NavLink>
                </div>

                <div className="preview">
                    <div className="preview-bar">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="preview-board">
                        {board.map((col) => (
                            <div className="preview-col" key={col.title}>
                                <h4>{col.title}</h4>
                                {col.cards.map((card) => (
                                    <div className="preview-card" key={card}>{card}</div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <h2>Everything your team needs</h2>
                <p className="section-sub">Built on a multi-tenant foundation, so teams stay separate and secure.</p>
                <div className="feature-grid">
                    {features.map((f) => (
                        <div className="feature-card" key={f.title}>
                            <div className="feature-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p>{f.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section">
                <h2>How it works</h2>
                <div className="steps">
                    {steps.map((s, i) => (
                        <div className="step" key={s.title}>
                            <div className="step-number">{i + 1}</div>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="cta">
                <h2>Ready to get your team organised?</h2>
                <p>Create your workspace and invite your team today.</p>
                <NavLink to="/signin" className="btn btn-primary">Create your workspace</NavLink>
            </section>
        </div>
    )
}

export default Home