import { profile } from "../config";

const AboutMe = () => {
  return (
    <section className="narrow">
      <h1>Sobre mí</h1>
      {profile.about.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      <h2>Tecnologías</h2>
      <ul className="skills">
        {profile.skills.map((skill) => (
          <li key={skill} className="tag">{skill}</li>
        ))}
      </ul>
      <p>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>{" · "}
        <a href={`https://github.com/${profile.githubUser}`} target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </section>
  );
};

export { AboutMe };