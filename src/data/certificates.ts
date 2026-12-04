export type Certificate = {
  title: string
  file: string
}

export const certificates: Certificate[] = [
  {
    title: 'AWS Essential Training for Developers',
    file: new URL(
      '../assets/CertificateOfCompletion_AWS Essential Training for Developers.pdf',
      import.meta.url,
    ).href,
  },
  {
    title: 'AWS Certified Solutions Architect — Professional Cert Prep',
    file: new URL(
      '../assets/CertificateOfCompletion_AWS Certified Solutions Architect  Professional SAPC02 Cert Prep.pdf',
      import.meta.url,
    ).href,
  },
  {
    title: 'AWS Certified Solutions Architect — Associate Cert Prep',
    file: new URL(
      '../assets/CertificateOfCompletion_AWS Certified Solutions Architect  Associate SAAC03 Cert Prep.pdf',
      import.meta.url,
    ).href,
  },
  {
    title: 'AWS Certified Cloud Practitioner Cert Prep',
    file: new URL(
      '../assets/CertificateOfCompletion_AWS Certified Cloud Practitioner CLFC02 Cert Prep.pdf',
      import.meta.url,
    ).href,
  },
  {
    title: 'Advanced MongoDB: Efficient and Secure Data Management',
    file: new URL(
      '../assets/CertificateOfCompletion_Advanced MongoDB Efficient and Secure Data Management.pdf',
      import.meta.url,
    ).href,
  },
  {
    title: 'MongoDB C Developer Associate Cert Prep',
    file: new URL(
      '../assets/CertificateOfCompletion_MongoDB C Developer Associate Cert Prep.pdf',
      import.meta.url,
    ).href,
  },
]
