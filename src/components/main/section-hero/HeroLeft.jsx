import HeroCircle from "./HeroCircle"

const HeroLeft = () => {
  return (
    <div className="col-lg-4 d-flex d-xl-block flex-column justify-content-center align-items-center">
      <div className="pe-xl-5">
        <p className="pe-5 mt-5 heroPara position-relative">Hi, I’m a learning React student building a simple interactive site with components, hooks, and styles.</p>
      </div>
      <HeroCircle />
    </div>
  )
}

export default HeroLeft