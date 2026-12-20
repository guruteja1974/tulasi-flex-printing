import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../../components/common/SectionHeading.jsx';
import { portfolioReferences } from '../../data/homeData.js';
import './PortfolioSection.css';

const featuredProjects = [
  portfolioReferences[2],
  portfolioReferences[0],
  portfolioReferences[1],
  portfolioReferences[3],
  portfolioReferences[4],
];

export default function PortfolioSection() {
  return (
    <section
      aria-labelledby="home-portfolio-title"
      className="home-portfolio section"
      id="home-portfolio"
    >
      <div className="container--wide">
        <div className="home-portfolio__layout">
          <div className="home-portfolio__intro">
            <SectionHeading
              className="home-portfolio__heading"
              id="home-portfolio-title"
              eyebrow="Featured Concepts"
              title="Portfolio"
              description="Explore sample directions across print, display, and identity."
            />
            <div className="home-portfolio__aside">
              <Link className="home-portfolio__all-link" to="/portfolio">
                View all work
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>

          <div className="home-portfolio__grid">
            {featuredProjects.map((project) => (
              <article className="home-project-card" key={project.title}>
                <div className="home-project-card__image">
                  <img alt={project.imageAlt} loading="lazy" src={project.image} />
                  <span className="home-project-card__category">
                    {project.category}
                  </span>
                  <span className="home-project-card__view" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </div>
                <div className="home-project-card__body">
                  <h3>{project.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
