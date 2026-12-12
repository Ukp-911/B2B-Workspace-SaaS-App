import { NavLink } from "react-router-dom"
import "./features.css"

const mainFeatures = [
    { icon: "🏢", title: "Isolated workspaces", text: "Every organisation gets its own workspace. Data is filtered by organisation on every request, so teams never see each other's work." },
    { icon: "👥", title: "Roles per workspace", text: "A person can be an admin in one workspace and a viewer in another. Roles are stored per membership." },
    { icon: "✅", title: "Task tracking", text: "Create tasks, follow their status from to-do to done, and see who created each one." },
    { icon: "🔀", title: "Multiple workspaces", text: "Belong to several organisations with one account and switch between them." },
]

const securityFeatures = [
    { title: "Argon2 password hashing", text: "Passwords are never stored in plain text. They are hashed with Argon2, a modern algorithm built to resist brute-force attacks." },
    { title: "Short-lived access tokens", text: "Sessions use signed JWT access tokens that expire quickly, with separate refresh tokens to stay logged in." },
    { title: "Server-side permissions", text: "Every action is checked on the server against your role. Hiding a button is never the only protection." },
    { title: "Safe account deletion", text: "Delete your account at any time. Workspaces keep their tasks, and the last admin of a workspace can't leave it unmanaged." },
]

const roles = [
    { role: "Admin", view: true, create: true, edit: true, remove: true },
    { role: "Member", view: true, create: true, edit: true, remove: false },
    { role: "Viewer", view: true, create: false, edit: false, remove: false },
]

const roadmap = [
    { icon: "✉️", title: "Team invites", text: "Invite people to a workspace by email." },
    { icon: "💬", title: "Team chat", text: "Real-time channels for every workspace." },
    { icon: "📝", title: "Shared documents", text: "Edit documents together in real time." },
]

const Mark = ({ yes }) => (
    <span className={yes ? "mark-yes" : "mark-no"}>{yes ? "✓" : "—"}</span>
)

const Features = () => {
    return (
        <div className="features-page">
            <section className="features-hero">
                <span className="features-badge">Features</span>
                <h1>
                    Built for teams that<br />
                    <span className="features-gradient">take security seriously</span>
                </h1>
                <p>
                    NEXORA combines simple task tracking with the workspace, role and
                    security model that real business software needs.
                </p>
            </section>

            <section className="features-section">
                <h2>Core features</h2>
                <div className="features-grid">
                    {mainFeatures.map((f) => (
                        <div className="features-card" key={f.title}>
                            <div className="features-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p>{f.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="features-section">
                <h2>Roles and permissions</h2>
                <p className="features-sub">Give each person exactly the access they need.</p>
                <div className="features-table-wrap">
                    <table className="features-table">
                        <thead>
                            <tr>
                                <th>Role</th>
                                <th>View</th>
                                <th>Create</th>
                                <th>Edit</th>
                                <th>Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {roles.map((r) => (
                                <tr key={r.role}>
                                    <td>{r.role}</td>
                                    <td><Mark yes={r.view} /></td>
                                    <td><Mark yes={r.create} /></td>
                                    <td><Mark yes={r.edit} /></td>
                                    <td><Mark yes={r.remove} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="features-section">
                <h2>Security you can rely on</h2>
                <div className="features-list">
                    {securityFeatures.map((s) => (
                        <div className="features-list-item" key={s.title}>
                            <div className="features-check">✓</div>
                            <div>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="features-section">
                <h2>Coming soon</h2>
                <div className="features-grid features-grid-3">
                    {roadmap.map((r) => (
                        <div className="features-card features-card-soon" key={r.title}>
                            <span className="features-soon-tag">Soon</span>
                            <div className="features-icon">{r.icon}</div>
                            <h3>{r.title}</h3>
                            <p>{r.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="features-cta">
                <h2>Start organising your team</h2>
                <p>Create a workspace and get your team on the same page.</p>
                <NavLink to="/signin" className="features-btn">Get started free</NavLink>
            </section>
        </div>
    )
}

export default Features