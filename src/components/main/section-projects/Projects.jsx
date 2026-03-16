import { projects } from "../../../constants/constants"
import "./projects.css"

const Projects = () => {
  return (
    <section id="projects" className="projects-simple">
      <h2>Mini Projects</h2>
      <div className="project-list">
        {projects.map((item, idx) => (
          <div key={idx} className="project-card">
            {item.img && <img src={item.img} alt={item.title} className="project-thumb" />}
            <h3>{item.title}</h3>
            <span>{item.tag}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects