import "./cv.css";
import { Figtree, Source_Serif_4 } from "next/font/google";
import { cv } from "./data";

// Not preloaded: the home page only needs them once the preview opens
const figtree = Figtree({ variable: "--font-cv", subsets: ["latin"], preload: false });
const serif = Source_Serif_4({ variable: "--font-cv-serif", subsets: ["latin"], preload: false });

export default function CvContent() {
  return (
    <article className={`cv ${figtree.variable} ${serif.variable}`}>
      <h1>{cv.name}</h1>
      <p>
        <b>{cv.title}</b> · {cv.place}
      </p>
      <ul className="cv-links">
        {cv.links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <h2>Profile</h2>
      <p>{cv.profile}</p>

      <h2>Experience</h2>
      {cv.experience.map((job) => (
        <section key={job.role}>
          <h3>
            <b>{job.role}</b>
            {job.place ? `, ${job.place}` : ""} · <span>{job.period}</span>
          </h3>
          <ul>
            {job.points.map(({ text, link }) => (
              <li key={text}>
                {text}
                {link ? (
                  <>
                    {" "}
                    <a href={link.href}>{link.label}</a>.
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Selected projects</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">What it is</th>
            <th scope="col">Stack</th>
          </tr>
        </thead>
        <tbody>
          {cv.projects.map((project) => (
            <tr key={project.name}>
              <td>
                {project.href ? <a href={project.href}>{project.name}</a> : project.name}
              </td>
              <td>{project.description}</td>
              <td>{project.stack}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Skills</h2>
      <ul>
        {cv.skills.map((skill) => (
          <li key={skill.area}>
            <b>{skill.area}:</b> {skill.items}
          </li>
        ))}
      </ul>

      <h2>Education</h2>
      <p>
        <b>{cv.education.title}</b>, {cv.education.school} ·{" "}
        <span>{cv.education.period}</span> · <b>{cv.education.grade}</b>
      </p>

      <h2>Languages</h2>
      <p>{cv.languages}</p>
    </article>
  );
}
