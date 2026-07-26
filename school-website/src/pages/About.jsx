import { about, school } from '../data/schoolData'

function About() {
  return (
    <div className="page about-page">
      <section className="page-intro">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>Our story at {school.fullName}</h1>
          <p className="lede">{about.mission}</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-history">
          <h2>History</h2>
          <p>{about.history}</p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2>Programs</h2>
          <p className="section-support">
            Ordinary levels and Technical Secondary School trades offered at {school.fullName}.
          </p>

          <h3 className="program-group-title">Academic levels</h3>
          <div className="program-grid levels-grid">
            {about.levels.map((level) => (
              <article key={level.title} className="program-item">
                <h3>{level.title}</h3>
                <p>{level.text}</p>
              </article>
            ))}
          </div>

          <h3 className="program-group-title">Trades</h3>
          <div className="program-grid trades-grid">
            {about.trades.map((trade) => (
              <article key={trade.title} className="program-item">
                <h3>{trade.title}</h3>
                <p>{trade.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>GSNDP School leaders</h2>
          <p className="section-support">
            The leadership team guiding {school.fullName}.
          </p>
          <div className="faculty-grid leaders-grid">
            {about.schoolLeaders.map((person) => (
              <article key={person.name} className="faculty-item">
                <img src={person.photo} alt={person.name} />
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2>Faculty Highlights Leaders</h2>
          <p className="section-support">
            Teachers who support learning across Ordinary Levels and TSS Trades.
          </p>
          <div className="faculty-grid">
            {about.faculty.map((person) => (
              <article key={person.name} className="faculty-item">
                <img src={person.photo} alt={person.name} />
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
