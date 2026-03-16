import { Header, Hero, Solutions, About, Process, Projects, Footer } from "./components"

const App = () => {
  return (
    <div className="app-main">
      <Header />
      <main className="main-content">
        <Hero />
        <Solutions />
        <About />
        <Process />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}

export default App