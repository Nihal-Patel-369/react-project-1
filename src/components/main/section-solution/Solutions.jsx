import { ourSolutions } from "../../../constants/constants"
import "./solutions.css"

const Solutions = () => {
  return (
    <section id="skills" className="skills-section">
      <h2>Skills I Practice</h2>
      <div className="skills-grid">
        {ourSolutions.map((item, idx) => (
          <div key={idx} className="skill-card">
            <h3>{item.title}</h3>
            <p>{item.des}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Solutions