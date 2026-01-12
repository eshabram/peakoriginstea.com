import { Link } from 'react-router-dom'

const Home = () => (
  <div className="stack gap-xl">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Peak Origins Tea</p>
        <h1>Premium high mountain oolongs, expanding into single origin teas.</h1>
        <p className="lead">
          Directly sourced from Taiwan and select origins. Taste hot and iced pours at farmers
          markets around California, and bring home the lots you love.
        </p>
        <div className="cta-row">
          <Link className="btn primary" to="/retail">
            Shop oolongs
          </Link>
          <Link className="btn ghost" to="/contact">
            See market schedule
          </Link>
        </div>
        <div className="hero-badges">
          <span className="pill ghost">High mountain oolongs</span>
          <span className="pill ghost">Monterey County markets (and beyond)</span>
        </div>
      </div>
      <div className="hero-panel">
        <div className="panel-card">
          <div className="hero-logo-block">
            <img
              src="/images/0bb1c337-2136-4e1d-8678-9e7a8deadad4.png"
              alt="Peak Origins Tea logo"
              className="hero-logo"
            />
            <p className="muted">Carmel Valley based · Market tastings</p>
          </div>
          <p className="muted">This week’s pour</p>
          <h3>Misty High Mountain</h3>
          <p className="muted">Orchid, cream, misty pine · Hot + iced</p>
          <div className="chip-row">
            <span className="pill solid">Spring harvest</span>
            <span className="pill ghost">Pickup available</span>
          </div>
          <Link className="text-link" to="/contact">
            Get market times →
          </Link>
        </div>
      </div>
    </section>

    <section className="feature-rows">
      <div className="feature-card">
        <p className="eyebrow">Farmers markets</p>
        <h3>Hot and iced pours, tasting flights, and brew gear on-site.</h3>
        <p className="muted">
          Meet us at Monterey County markets (and beyond). We pour by the cup, brew small flights,
          and share sourcing stories from Taiwan and upcoming single-origin lots.
        </p>
        <Link className="text-link" to="/contact">
          Get the market schedule →
        </Link>
      </div>
      <div className="feature-card">
        <p className="eyebrow">Membership</p>
        <h3>Early drops and sample kits for new teas.</h3>
        <p className="muted">
          First access to limited oolongs and small sample sets so you can taste before buying bags.
        </p>
        <Link className="text-link" to="/membership">
          View tiers →
        </Link>
      </div>
    </section>
  </div>
)

export default Home
