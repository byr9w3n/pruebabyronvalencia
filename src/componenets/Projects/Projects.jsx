import pr1 from '../../assets/images/web4.png';
import pr2 from '../../assets/images/web5.png';
import pr3 from '../../assets/images/web6.png';
import '../Projects/Projects.css';

const Projects = () => {
  return (
    <section className="projects">
      <div className="projects__header">
        <h2 className="projects__title">Projects</h2>
        <p className="projects__description">
          A complete list of my featured projects built with the latest technologies.
        </p>
      </div>

      <div className="projects__container">

        <article className="project__card">
          <img
            src={pr3}
            alt="Creative project"
            className="project__image"
          />

          <div className="project__content">
            <h3>Project - One</h3>
            <p>
              Some quick example text to build on the card title
              and make up the bulk of the card's content.
            </p>

          </div>
        </article>

        <article className="project__card">
          <img
            src={pr2}
            alt="Backend project"
            className="project__image"
          />

          <div className="project__content">
            <h3>Project - Two</h3>
            <p>
              Some quick example text to build on the card title
              and make up the bulk of the card's content.
            </p>
          </div>
        </article>

        <article className="project__card">
          <img
            src={pr1}
            alt="Mobile project"
            className="project__image"
          />

          <div className="project__content">
            <h3>Project - Three</h3>
            <p>
              Some quick example text to build on the card title
              and make up the bulk of the card's content.
            </p>
          </div>
        </article>

      </div>
    </section>
  );
};

export default Projects;
