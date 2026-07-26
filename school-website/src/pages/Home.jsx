import { Link } from 'react-router-dom'
import { hero, school } from '../data/schoolData'

function Home() {
  return (
    <section className="home-hero" style={{ '--hero-image': `url(${hero.image})` }}>
      <div className="home-hero-veil" />
      <div className="container home-hero-content">
        <p className="home-brand animate-rise">{school.fullName}</p>
        <h1 className="home-headline animate-rise delay-1">{hero.headline}</h1>
        <p className="home-support animate-rise delay-2">{hero.support}</p>
        <div className="home-actions animate-rise delay-3">
          <Link to="/gallery" className="btn-primary">
            View gallery
          </Link>
          <Link to="/about" className="btn-ghost">
            About us
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Home
