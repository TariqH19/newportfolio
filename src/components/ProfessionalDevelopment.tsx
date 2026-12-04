import { certificates } from '../data/certificates'

export function ProfessionalDevelopment() {
  return (
    <section
      className="section professional-development"
      id="certificates"
      aria-labelledby="professional-development-title"
    >
      <div className="container">
        <div className="professional-development__heading">
          <p className="section-label">Ongoing learning</p>
          <h2 id="professional-development-title">Professional development</h2>
        </div>

        <ul className="certificate-list">
          {certificates.map((certificate, index) => (
            <li className="certificate-item" key={certificate.title}>
              <span className="certificate-item__number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="certificate-item__details">
                <h3>{certificate.title}</h3>
                <p>LinkedIn Learning</p>
              </div>
              <a
                className="certificate-item__link"
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View certificate: ${certificate.title}`}
              >
                View certificate <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
