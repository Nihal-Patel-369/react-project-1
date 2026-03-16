import { footerShape, servicesFooter, resourcesFooter } from "../../../constants/constants"
import { RiTimeLine } from "@remixicon/react"

import PrintList from "./PrintList"
const FooterNav = () => {
  return (
    <div>
      <div>
        <img className="footer-img" src={footerShape} alt="" />
      </div>
      <div className="row gy-4 gy-md-0">

        <div className="col-md-4">
          <div className="d-flex flex-column gap-3">
            <h4>Services</h4>
            <PrintList data={servicesFooter} />
          </div>
        </div>

        <div className="col-md-4">
          <div className="d-flex flex-column gap-3">
            <h4>Resources</h4>
            <PrintList data={resourcesFooter}/>
          </div>
        </div>

        <div className="col-md-4 z-5">
          <div>
            <h4>Contact Info</h4>
            <p className="text-gray">Remote student workspace</p>
            <p className="m-0 fw-bolder">P:+1 (123) 456-7890</p>
            <p className="m-0 fw-bolder">M:hello@codecampus.dev</p>
            <p className="text-gray mt-3"><span><RiTimeLine /></span> Wed-Sun 10am-8pm</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default FooterNav