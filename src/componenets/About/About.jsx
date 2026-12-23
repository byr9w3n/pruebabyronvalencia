import avatar from "../../assets/images/avatar.svg";
import "../About/About.css";

const About = () => {
  return (
    <section className="about">
      <div className="about__content">
        <h2 className="about__title">
          i'mm passionate about Web
          <br />
          Development
        </h2>

        <p className="about__description">
          I am a proactive individual passionate about teamwork
          and eager to learn and apply the latest technologies to
          build innovative solutions.
        </p>

        <div className="about__buttons">
          <a href="/login" className="about__login">
            Login
          </a>
          <a href="#" className="about__cv">
            curriculum
          </a>
        </div>
      </div>

      <figure className="about__figure">
        <img
          src={avatar}
          alt="Developer illustration"
          className="about__image"
        />
      </figure>
    </section>
  );
};

export default About;
