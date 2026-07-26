import { dashboardData, school } from '../data/schoolData'

function Dashboard() {
  return (
    <div className="page dashboard-page">
      <section className="page-intro">
        <div className="container">
          <p className="eyebrow">Dashboard</p>
          <h1>{school.fullName} overview</h1>
          <p className="lede">Enrollment, events, and campus notices at a glance.</p>
        </div>
      </section>

      <section className="section">
        <div className="container stats-row">
          {dashboardData.stats.map((stat) => (
            <article key={stat.label} className="stat-block">
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container dash-columns">
          <div>
            <h2>Upcoming events</h2>
            <ul className="event-list">
              {dashboardData.events.map((event) => (
                <li key={event.title}>
                  <span className="event-date">{event.date}</span>
                  <div>
                    <strong>{event.title}</strong>
                    <p>{event.place}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Recent notices</h2>
            <ul className="notice-list">
              {dashboardData.notices.map((notice) => (
                <li key={notice.title}>
                  <strong>{notice.title}</strong>
                  <p>{notice.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
