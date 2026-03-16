import { processCards } from "../../../constants/constants"
import "./process.css"

const Process = () => {
  return (
    <section id="process" className="process-simple">
      <h2>How I built this</h2>
      <div className="process-items">
        {processCards.map((card, idx) => (
          <div key={idx} className="process-item">
            <div className="process-item-number">{idx + 1}</div>
            <div>
              <h3>{card.title}</h3>
              <p>{card.des}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Process