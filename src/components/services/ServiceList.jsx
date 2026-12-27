import { serviceImage } from '../../data/pageImages';

const services = ['group workout', 'Personal Training', 'Muscle Building', 'DIGITAL COACHING', 'PERSONAL TRAINING', 'WEIGHLOSS PROGRAM', 'Child Fitness', 'Boxing Classes'];

export default function ServiceList() {
  return (
    <section className="services-container">
      <div className="services-grid">
        {services.map((title, index) => (
          <article className="services-card" key={title}>
            <img src={serviceImage(index + 1)} width="598" height="340" alt={title} />
            <div className="services-caption">
              <h2>{title}</h2>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </div>
          </article>
        ))}
      </div>
      {/* The ninth service (page 2) was not part of the export */}
      <nav className="services-pages" aria-label="Pagination">
        <span aria-current="page">1</span><span aria-disabled="true">2</span>
        <span aria-disabled="true"><i className="caseicon-angle-arrow-right" /></span>
      </nav>
    </section>
  );
}
