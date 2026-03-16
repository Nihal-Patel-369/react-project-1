import { aboutBanner } from "../../../constants/constants"
import "./about.css"

const About = () => {
  return (
    <section id="about" className="about-simple">
      <div className="about-top">
        <img src={aboutBanner} alt="about" className="about-image" />
        <div>
          <h2>About Me</h2>
          <p>I am a beginner who is learning React by rewriting sections and building components.</p>
          <p>This project shows simple useState, mapping, and navigation with minimal dependencies.</p>
        </div>
      </div>
    </section>
  )
}

export default About