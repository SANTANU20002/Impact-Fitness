import { useState } from 'react';
const aboutmainimage = '/assets/images/about/about-main.webp';
import AboutHeading from './AboutHeading';

const features = [
  ['gym', 'Our Mission & Approach'], ['weight', 'State of the Art Equipment'],
  ['virtual-reality-fitness', 'Education & Top Trainers'], ['kettlebell', 'J Series Results-based Training'],
  ['towel', 'MODERN EQUIPMENT'],
];
const description = 'Take advantage of our spacious gym equipped with a wide range of gym fitness machines so you can achieve the maximum benefits from your workouts.';

export default function AboutFeatures() {
  const [active, setActive] = useState(0);
  return (
    <section className="about-section about-features">
      <div className="about-container about-features-grid">
        <img className="about-features-image" src={aboutmainimage} width="568" height="600" alt="Gym training" />
        <div>
          <AboutHeading>Amazing features of Impact Fitness</AboutHeading>
          <div className="about-tabs">
            <div className="about-tab-list">
              {features.map(([icon, label], index) => (
                <button type="button" key={label} className={`about-tab${index === active ? ' about-tab-active' : ''}`} aria-pressed={index === active} onClick={() => setActive(index)}>
                  <i className={`flaticon-${icon}`} aria-hidden="true" />{label}
                </button>
              ))}
            </div>
            <div className="about-tab-panel" aria-live="polite">
              <h3>{features[active][1]}</h3>
              <p>{description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
