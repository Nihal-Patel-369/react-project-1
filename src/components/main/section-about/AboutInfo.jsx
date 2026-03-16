import Clients from "./AboutInfoComponents/Clients"
import SectionSubHeading from "../../common/SectionSubHeading"


const AboutInfo = () => {
  return (
      <div>

        <SectionSubHeading text="ABOUT THE PROJECT" />

        <h2 className="display-5 fw-normal mt-4">A simple portfolio-style site built with React hooks, component composition, and CSS modules.</h2>

        <div className="mt-4">
          <Clients />
        </div>

        <p className="fs-5 w-75 pe-5 text-body-secondary">Learning by doing is the best approach. This sample shows reusable cards, lists, and a little interactive menu.</p>

        <div className="w-75 border-top-gray mt-5 about-border-deco">
          <div className="d-flex gap-3 pt-3">
            <div>
              <p className="m-0 fw-normal display-1">5</p>
              <p className="m-0 text-secondary">Sections created in one day</p>
            </div>
            <div>
              <p className="m-0 fw-normal display-1">12</p>
              <p className="m-0 text-secondary">Reusable components in the project</p>
            </div>
          </div>
        </div>
      </div>
  )
}

export default AboutInfo