import "./About.css"

const highlights = [
    { value: "3", label: "Workspace roles" },
    { value: "2", label: "Token types" },
    { value: "Argon2", label: "Password hashing" },
    { value: "Per-org", label: "Data isolation" },
]

const principles = [
    { icon: "🔐", title: "Security first", text: "Passwords are hashed, sessions are short-lived, and every permission is checked on the server." },
    { icon: "🏢", title: "Isolated by design", text: "Each organisation's data is separated from every other organisation's, on every request." },
    { icon: "🎯", title: "Simple to use", text: "A clear workspace, clear roles, and clear tasks, without a pile of settings to learn." },
    { icon: "🤝", title: "Honest by default", text: "We say what is built today and label what is still coming, so you know what to expect." },
]

const stack = [
    { group: "Frontend", items: ["React", "Vite", "React Router"] },
    { group: "Backend", items: ["FastAPI", "SQLAlchemy", "Alembic"] },
    { group: "Database", items: ["PostgreSQL"] },
    { group: "Security", items: ["JWT", "Argon2", "Role-based access"] },
]

const flow = [
    { name: "React", text: "The interface" },
    { name: "FastAPI", text: "Auth, roles, API" },
    { name: "PostgreSQL", text: "Organisation data" },
]

const About = () => {
    return (
        <div className="about-page">
            <section className="about-hero">
                <span className="about-badge">About</span>
                <h1>
                    Software for teams that value<br />
                    <span className="about-gradient">clarity and security</span>
                </h1>
                <p>
                    NEXORA is a multi-tenant task management platform. Every team gets its
                    own workspace, with roles and permissions that are enforced on the server.
                </p>
            </section>

            <section className="about-highlights">
                {highlights.map((h) => (
                    <div className="about-stat" key={h.label}>
                        <div className="about-stat-value">{h.value}</div>
                        <div className="about-stat-label">{h.label}</div>
                    </div>
                ))}
            </section>

            <section className="about-section">
                <h2>What we believe</h2>
                <div className="about-grid">
                    {principles.map((p) => (
                        <div className="about-card" key={p.title}>
                            <div className="about-icon">{p.icon}</div>
                            <h3>{p.title}</h3>
                            <p>{p.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-section">
                <h2>How it's built</h2>
                <p className="about-sub">A modern stack, with security handled by the backend.</p>

                <div className="about-flow">
                    {flow.map((f, i) => (
                        <div className="about-flow-item" key={f.name}>
                            <div className="about-flow-box">
                                <strong>{f.name}</strong>
                                <span>{f.text}</span>
                            </div>
                            {i < flow.length - 1 && <span className="about-arrow">→</span>}
                        </div>
                    ))}
                </div>

                <div className="about-stack">
                    {stack.map((s) => (
                        <div className="about-stack-group" key={s.group}>
                            <h4>{s.group}</h4>
                            <div className="about-chips">
                                {s.items.map((item) => (
                                    <span className="about-chip" key={item}>{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-section">
                <h2>The builder</h2>
                <div className="about-creator">
                    <div className="about-avatar">UK</div>
                    <div className="about-creator-info">
                        <h3>Ujjwal Kumar Pal</h3>
                        <span>Full-stack developer</span>
                        <p>
                            NEXORA is a full-stack project built from scratch, including its
                            authentication, organisations and role-based permissions, to learn
                            how production backends are designed.
                        </p>
                        <a
                            className="about-btn"
                            href="https://github.com/Ukp-911/B2B-Workspace-SaaS-App"
                            target="_blank"
                            rel="noreferrer"
                        >
                            View on GitHub
                        </a>
                    </div>
                </div>
            </section>

            <section className="about-contact">
                <h2>Get in touch</h2>
                <p>Questions, feedback, or interested in the Enterprise plan?</p>
                <a className="about-btn primary" href="mailto:your-email@example.com">
                    Email us
                </a>
            </section>
        </div>
    )
}

export default About