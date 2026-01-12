import { useStore } from '../context/StoreContext.jsx'

const tiers = [
  {
    id: 'base',
    name: 'Base',
    price: '$15 / mo',
    perks: [
      'Monthly curated sample flight',
      'Brew guides + water recipes',
      'Early notice on market tastings',
    ],
  },
  {
    id: 'ascending',
    name: 'Ascending',
    price: '$32 / mo',
    perks: [
      'Two 50g bags each month',
      'Priority on limited drops',
      'Reserve for market pickup',
    ],
  },
  {
    id: 'peak',
    name: 'Peak',
    price: '$58 / mo',
    perks: [
      'Monthly reserve/high-mountain oolong',
      'Ceramic or gaiwan add-on pricing',
      'Guided tastings at markets/pop-ups',
    ],
  },
]

const Membership = () => {
  const { memberTier, setMemberTier } = useStore()

  return (
    <div className="stack gap-xl">
      <section className="section-header">
        <p className="eyebrow">Membership</p>
        <h2>Early access, sample kits, and pre-orders for market pickup.</h2>
        <p className="muted">
          Select a tier that fits your ritual. Adjust anytime. Members receive first access to new
          high mountain oolongs, taste kits, and options to reserve bags for pickup.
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
              {memberTier === tier.name ? 'Selected' : 'Choose tier'}
            </button>
          </article>
        ))}
      </div>

      <section className="panel-card contact-card">
        <p className="eyebrow">Questions</p>
        <h3>Not sure where to start?</h3>
        <p className="muted">
          Tell us your favorite flavors and we will pair you with the right teas and water recipe.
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
              placeholder="Green, roasted oolong, chai spice level, sweetness..."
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
