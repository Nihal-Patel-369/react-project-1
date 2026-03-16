import "./section-hero.css"
import { useState } from "react"
import { HeroVid } from "../../../constants/constants"

const Hero = () => {
  const [done, setDone] = useState(false)
  return (
    <section id="home" className="hero-student">
      <video className="hero-video" autoPlay muted loop playsInline>
        <source src={HeroVid} type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-inner">
        <div className="hero-headline">
          <h1>Modern Fullscreen React Showcase</h1>
          <p>Learn React by building a full-screen, animated UI with images, cards and smooth transitions.</p>
          <button onClick={() => setDone(!done)} className="hero-button">{done ? "Completed" : "Run Quick Check"}</button>
          {done && <span className="hero-text">✅ Interaction confirmed</span>}
        </div>
        <div className="hero-highlights">
          <article><h3>Full-screen hero</h3><p>Immersive visual introduction with video background.</p></article>
          <article><h3>Animated cards</h3><p>Subtle keyframe movement and gradients.</p></article>
          <article><h3>Student code style</h3><p>Beginner-friendly React and plain CSS.</p></article>
        </div>
      </div>
    </section>
  )
}

export default Hero