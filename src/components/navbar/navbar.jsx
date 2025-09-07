export function Navbar() {
  return (
    <>
      <div className="container">
        <header className="d-flex flex-wrap justify-content-center py-3 mb-4 border-bottom ">
          <a
            href="/"
            className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
          >
            <svg className="bi me-2 " width="40" height="32" aria-hidden="true" >
            </svg>
             <span className="fs-3 fw-bold text-success ">EMI CALCULATOR</span>
          </a>
          <ul className="nav nav-pills text-success">
            <li className="nav-item">
              <a href="#" className="nav-link bg-success text-light " aria-current="page">
                HL Calculator
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link text-success">
                FD Calculator
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link text-success">
                Pricing
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link text-success">
                FAQs
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link text-success">
                About
              </a>
            </li>
          </ul>
        </header>
      </div>
    </>
  );
}
