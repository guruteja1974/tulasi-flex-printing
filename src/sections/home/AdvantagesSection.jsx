import { ArrowUpRight, Award } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import { homeAdvantages } from '../../data/homeData.js';
import './AdvantagesSection.css';

export default function AdvantagesSection() {
  return (
    <section
      aria-labelledby="home-advantages-title"
      className="home-advantages section"
      id="home-advantages"
    >
      <div className="container--wide">
        <div className="home-advantages__intro">
          <SectionHeading
            className="home-advantages__heading"
            id="home-advantages-title"
            description="More than three decades of printing experience, with a personal local point of contact."
            eyebrow="Experience that shows"
            title="Why Choose Us?"
          />
        </div>

        <div className="home-advantages__experience">
          <span><Award aria-hidden="true" size={27} /></span>
          <div>
            <strong>30+ Years of Industry Experience</strong>
            <small>A trusted name in printing and advertising</small>
          </div>
        </div>

        <div className="home-advantages__grid">
          {homeAdvantages.map(({ number, title, description, icon: Icon }) => (
            <article className="home-advantage-card" key={number}>
              <div className="home-advantage-card__top">
                <span>{number}</span>
                <Icon aria-hidden="true" size={16} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span aria-hidden="true" className="home-advantage-card__rule" />
              <ArrowUpRight
                aria-hidden="true"
                className="home-advantage-card__arrow"
                size={15}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
