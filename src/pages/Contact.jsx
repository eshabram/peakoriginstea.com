const Contact = () => (
  <div className="stack gap-lg">
    <header className="section-header">
      <p className="eyebrow">Contact</p>
      <h2>Meet us at farmers markets or send us a note.</h2>
      <p className="muted">
        Tell us what you enjoy and we will suggest a tea and brew method. We can also let you know
        which Monterey County market (or beyond) we will be pouring at next.
      </p>
    </header>

    <section className="split contact-card">
      <form
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" />
        </label>
        <label>
          Phone
          <input type="tel" name="phone" placeholder="Optional" />
        </label>
        <label className="full">
          Message
          <textarea
            name="message"
            rows="4"
            placeholder="Let us know what you’re curious about..."
          />
        </label>
        <button type="submit" className="btn primary">
          Send message
        </button>
      </form>
      <div className="panel-card">
        <p className="eyebrow">Where to find us</p>
        <h3>Farmers markets across Monterey County (and beyond)</h3>
        <p className="muted">Hot + iced pours, tasting flights, brewing tools.</p>
        <div className="chip-row">
          <span className="pill solid">Carmel Valley based</span>
          <span className="pill ghost">Monterey County + pop-ups</span>
        </div>
        <p className="eyebrow">Contact</p>
        <p className="muted">hello@peakoriginstea.com</p>
        <p className="muted">We will send the latest schedule</p>
      </div>
    </section>
  </div>
)

export default Contact
