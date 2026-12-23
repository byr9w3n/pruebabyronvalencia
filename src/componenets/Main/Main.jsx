import "../Main/Main.css"
import skill from "../../assets/images/skill.svg"


const Main = () => {
  return (
    <section className="skill">
      <div className="skill__content">
        <h2 className="skill__title">Skills</h2>

        <ul className="skill__list">
          <li>Problem-solving</li>
          <li>Teamwork</li>
          <li>Effective communication</li>
          <li>Adaptability</li>
          <li>Time management</li>
          <li>Proactivity</li>
        </ul>
      </div>

      <figure className="skill__figure">
        <img src={skill} className="skill__image"
        />
      </figure>
    </section>
  );
};

export default Main;