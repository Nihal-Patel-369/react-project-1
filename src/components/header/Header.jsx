import { useState } from "react"
import "./header.css"

const Header = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="header-box">
      <div className="header-inner">
        <div className="logo-text">CodeCampus</div>
        <button className="nav-toggle" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <nav className={`nav-simple ${open ? "show" : ""}`}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
      </nav>
    </header>
  )
}

export default Header