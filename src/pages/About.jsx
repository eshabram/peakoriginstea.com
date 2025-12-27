const About = () => (
  <div className="stack gap-xl">
    <section className="section-header">
      <p className="eyebrow">Our story</p>
      <h2>Peak Origins is a tea studio rooted in high mountain oolongs.</h2>
      <p className="muted">
        We partner directly with growers in Taiwan (and select origins to come) who share harvest
        data transparently. Each lot is cupped in-house, rested for balance, and shared with clear
        brewing notes so you can taste what the farmer intended.
      </p>
    </section>

    <section className="split">
      <div className="panel-card">
        <p className="eyebrow">Sourcing</p>
        <h3>Relationships first.</h3>
        <p className="muted">
          We work directly with producers in Taiwan and will expand to single origin lots like Assam
          and Ceylon as we grow. Every tea we share includes elevation, cultivar, farmer, and
          harvest window.
        </p>
        <ul className="checklist">
          <li>Small, traceable lots</li>
          <li>Direct relationships with farmers</li>
          <li>Transparent harvest details</li>
        </ul>
      </div>
      <div className="panel-card">
        <p className="eyebrow">Craft</p>
        <h3>Brew with clarity.</h3>
        <p className="muted">
          We cup and calibrate each lot, then share simple brew guides—gongfu and western—to make it
          easy at home or on the road.
        </p>
        <ul className="checklist">
          <li>Gongfu + western brew guides</li>
          <li>Market tastings with guided flights</li>
          <li>Flavor notes that stay true to origin</li>
        </ul>
      </div>
    </section>
  </div>
)

export default About
