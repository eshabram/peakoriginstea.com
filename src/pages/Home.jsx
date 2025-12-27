import { Link } from 'react-router-dom'
import { products } from '../data/products'

const spotlight = products.slice(0, 3)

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
            Shop teas
          </Link>
          <Link className="btn ghost" to="/membership">
            Join membership
          </Link>
        </div>
        <div className="hero-badges">
          <span className="pill ghost">High mountain oolongs</span>
          <span className="pill ghost">Monterey County markets (and beyond)</span>
          <span className="pill ghost">Direct relationships</span>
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
            <p className="muted">Small-batch tea studio</p>
          </div>
          <p className="muted">Market tasting this week</p>
          <h3>Misty High Mountain</h3>
          <p className="muted">Orchid, cream, misty pine · Hot + iced</p>
          <div className="chip-row">
            <span className="pill solid">Limited elevation</span>
            <span className="pill solid">Spring harvest</span>
          </div>
          <Link className="text-link" to="/retail">
            Pre-order for pickup →
          </Link>
        </div>
      </div>
    </section>

    <section className="card-grid">
      <div className="section-header">
        <p className="eyebrow">Offerings</p>
        <h2>Oolongs first, then a growing shelf of single origin teas.</h2>
        <p className="muted">
          High mountain oolongs from Taiwan, plus seasonal greens, chai, matcha, and
          brewing tools like gaiwans, tea sets, and strainers.
        </p>
      </div>
      <div className="grid">
        {spotlight.map((item) => (
          <article key={item.id} className="product-card">
            <div className="badge">{item.badge}</div>
            <h3>{item.name}</h3>
            <p className="muted">{item.description}</p>
            <p className="notes">{item.notes}</p>
            <div className="card-footer">
              <span>${item.price}</span>
              <Link to="/retail" className="text-link">
                Add to cart →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="feature-rows">
      <div className="feature-card">
        <p className="eyebrow">Membership</p>
        <h3>Members get early access and sample kits for new lots.</h3>
        <p className="muted">
          Pick a tier for seasonal sample flights, pre-orders for market pickup, and first dibs on
          limited oolongs.
        </p>
        <Link className="btn primary" to="/membership">
          Explore membership
        </Link>
      </div>
      <div className="feature-card">
        <p className="eyebrow">Farmers markets</p>
        <h3>Hot and iced pours, tasting flights, and brew gear on-site.</h3>
        <p className="muted">
          Come taste with us at Monterey County farmers markets (and beyond). We pour by the cup,
          brew flights, and share sourcing stories from Taiwan and beyond.
        </p>
        <Link className="text-link" to="/contact">
          Get the market schedule →
        </Link>
      </div>
    </section>
  </div>
)

export default Home
