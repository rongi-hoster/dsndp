import { school } from '../data/schoolData'

function SchoolFooter() {
  return (
    <footer className="school-footer">
      <div className="container school-footer-inner">
        <div>
          <p className="footer-brand">{school.fullName}</p>
          <p className="footer-tag">{school.tagline}</p>
        </div>
        <div className="footer-meta">
          <p>{school.address}</p>
          <p>{school.phone}</p>
          <p>{school.email}</p>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} {school.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default SchoolFooter
