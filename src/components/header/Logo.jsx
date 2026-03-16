const Logo = ({variant}) => {
  return (
    <div className="d-flex align-items-center logo-container">
      <a href="#" className="text-decoration-none">
        <span className="fs-3 fw-bold" style={{ letterSpacing: '0.08em', color: variant === 'light' ? '#fff' : '#173459' }}>CodeCampus</span>
      </a>
    </div>
  )
}

export default Logo