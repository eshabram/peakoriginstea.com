const About = () => (
  <div className="stack gap-xl">
    <section className="section-header">
      <p className="eyebrow">Our story</p>
      <h2>Peak Origins is a family-run tea company rooted in Taiwanese tea.</h2>
      <p className="muted">
        Born and raised in Carmel Valley, we source exclusively from Taiwan across traditional
        styles, including black tea. Each lot is tasted in-house and only chosen if we would drink
        it every day.
      </p>
    </section>

    <section className="split">
      <div className="panel-card">
        <p className="eyebrow">Sourcing</p>
        <h3>Relationships first.</h3>
        <p className="muted">
          We source across Taiwan, focusing on premium seasonal lots, often spring and winter. We
          seek out organic teas when they are available, but most of our lineup is conventional. We
          concentrate on single varietal, single origin selections, while keeping room for standout
          blends and styles.
        </p>
        <ul className="checklist">
          <li>Taiwan-only sourcing</li>
          <li>Seasonal, premium-focused selection</li>
          <li>Quality we would drink daily</li>
        </ul>
      </div>
      <div className="panel-card">
        <p className="eyebrow">Craft</p>
        <h3>Brew with tradition.</h3>
        <p className="muted">
          With training in traditional styles, we teach customers how to brew each tea well. Our
          market tastings are hands-on, designed to build confidence in classic techniques.
        </p>
        <ul className="checklist">
          <li>Traditional brewing guidance</li>
          <li>Market tastings that teach technique</li>
          <li>Answers to sourcing and brew questions</li>
        </ul>
      </div>
    </section>
  </div>
)

export default About
