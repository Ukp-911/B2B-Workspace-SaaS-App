import { useState } from "react"
import { NavLink } from "react-router-dom"
import "./Pricing.css"

const plans = [
    {
        name: "Free",
        desc: "For small teams getting started.",
        monthly: 0,
        yearly: 0,
        cta: "Get started",
        features: ["1 workspace", "Up to 5 members", "Task tracking", "Admin, member and viewer roles"],
    },
    {
        name: "Pro",
        desc: "For growing teams that need more room.",
        monthly: 8,
        yearly: 6,
        cta: "Start with Pro",
        popular: true,
        features: ["Unlimited workspaces", "Unlimited members", "Task tracking", "Admin, member and viewer roles", "Team invites"],
    },
    {
        name: "Enterprise",
        desc: "For organisations with custom needs.",
        custom: true,
        cta: "Contact us",
        features: ["Everything in Pro", "Custom roles and permissions", "Audit logs", "Priority support"],
    },
]

const faqs = [
    { q: "Can I start for free?", a: "Yes. The Free plan has no time limit, and you can upgrade whenever your team grows." },
    { q: "What does per member mean?", a: "Pro is priced for each person in your workspace each month. Viewers and members count the same." },
    { q: "Can I change plans later?", a: "Yes. You can move up or down between plans at any time." },
    { q: "Is my team's data kept separate?", a: "Yes. Every workspace is isolated, and access is checked on the server for every request." },
]

const Pricing = () => {
    const [yearly, setYearly] = useState(false)

    return (
        <div className="pricing-page">
            <section className="pricing-hero">
                <span className="pricing-badge">Pricing</span>
                <h1>
                    Simple pricing,<br />
                    <span className="pricing-gradient">for teams of every size</span>
                </h1>
                <p>Start free and upgrade when your team needs more.</p>

                <div className="pricing-toggle">
                    <button
                        type="button"
                        className={!yearly ? "toggle-btn active" : "toggle-btn"}
                        onClick={() => setYearly(false)}
                    >
                        Monthly
                    </button>
                    <button
                        type="button"
                        className={yearly ? "toggle-btn active" : "toggle-btn"}
                        onClick={() => setYearly(true)}
                    >
                        Yearly <span className="toggle-save">Save 25%</span>
                    </button>
                </div>
            </section>

            <section className="pricing-grid">
                {plans.map((p) => (
                    <div className={p.popular ? "pricing-card popular" : "pricing-card"} key={p.name}>
                        {p.popular && <span className="pricing-popular-tag">Most popular</span>}
                        <h3>{p.name}</h3>
                        <p className="pricing-desc">{p.desc}</p>

                        <div className="pricing-price">
                            {p.custom ? (
                                <span className="price-amount">Custom</span>
                            ) : (
                                <>
                                    <span className="price-amount">${yearly ? p.yearly : p.monthly}</span>
                                    <span className="price-unit">{p.monthly === 0 ? "/ forever" : "/ member / month"}</span>
                                </>
                            )}
                        </div>

                        <NavLink
                            to={p.custom ? "/about" : "/signin"}
                            className={p.popular ? "pricing-btn primary" : "pricing-btn"}
                        >
                            {p.cta}
                        </NavLink>

                        <ul className="pricing-features">
                            {p.features.map((f) => (
                                <li key={f}><span className="pricing-tick">✓</span>{f}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>

            <section className="pricing-faq">
                <h2>Frequently asked questions</h2>
                {faqs.map((f) => (
                    <details className="faq-item" key={f.q}>
                        <summary>{f.q}</summary>
                        <p>{f.a}</p>
                    </details>
                ))}
            </section>

            <section className="pricing-cta">
                <h2>Ready to get started?</h2>
                <p>Create your free workspace in under a minute.</p>
                <NavLink to="/signin" className="pricing-btn primary">Create your workspace</NavLink>
            </section>
        </div>
    )
}

export default Pricing