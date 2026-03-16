import { RiArrowRightUpLine } from "@remixicon/react"
import ButtonCustom from "../../common/ButtonCustom.jsx"

const HeroRight = () => {
  return (
    <div className="col-lg-8">
      <div className="d-flex flex-column gap-4">
        <h1 className="display-1 fw-bolder">My First React Mini Project  <RiArrowRightUpLine size={60} /></h1>
        <div className="row justify-content-center gap-3 gap-xl-0 align-items-center g-3 g-lg-0">
          <div className="col-md-12 col-xl-3">
            <ButtonCustom text="Learn More" />
          </div>
          <div className="col-md-12 col-xl-9 pe-5">
            <p className="fs-5 m-0 me-xl-5 pe-xl-5">This is a beginner-style app with simple cards, sections, and a fresh pastel theme built from scratch.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroRight