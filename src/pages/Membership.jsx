import { useStore } from '../context/StoreContext.jsx'

const tiers = [
  {
    id: 'origin',
    name: 'Origin',
    price: '$20 per drop',
    perks: [
      'Quarterly tea drop (2 × 1oz bags)',
      'Two premium high-mountain selections',
      'Market pickup bonus: 0.5oz sample',
    ],
  },
  {
    id: 'peak',
    name: 'Peak',
    price: '$45 per drop',
    perks: [
      'Quarterly tea drop (2 × 2oz bags)',
      'Two premium high-mountain selections',
      'Priority access to limited lots',
      'Market pickup bonus: 0.5oz sample',
    ],
  },
]

const Membership = () => {
  const { memberTier, setMemberTier } = useStore()

  return (
    <div className="stack gap-xl">
      <section className="section-header">
        <p className="eyebrow">Membership</p>
        <h2>Quarterly drops of Taiwanese teas.</h2>
        <p className="muted">
          We release new teas in quarterly drops based on availability. Members are billed per drop
          and matched to preferred roast levels and styles, with first access to limited lots.
        </p>
      </section>

      <div className="grid tier-grid">
        {tiers.map((tier) => (
          <article
            key={tier.id}
            className={`panel-card ${memberTier === tier.name ? 'selected' : ''}`}
          >
            <div className="badge">Membership</div>
            <h3>{tier.name}</h3>
            <p className="eyebrow">{tier.price}</p>
            <ul className="checklist">
              {tier.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <button
              type="button"
              className="btn primary"
              onClick={() => setMemberTier(tier.name)}
            >
              {memberTier === tier.name ? 'Selected' : 'Request tier'}
            </button>
          </article>
        ))}
      </div>

      <section className="panel-card contact-card">
        <p className="eyebrow">Questions</p>
        <h3>Not sure where to start?</h3>
        <p className="muted">
          Tell us your preferred roast levels or styles and we will match you to upcoming drops.
        </p>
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
          <label className="full">
            Preferences
            <textarea
              name="preferences"
              rows="3"
              placeholder="Light roast, charcoal, high mountain, oxidation level, caffeine..."
            />
          </label>
          <button type="submit" className="btn primary">
            Send request
          </button>
        </form>
      </section>
    </div>
  )
}

export default Membership
