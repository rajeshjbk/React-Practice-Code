import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { EMICalculator } from "./components/emi-calculator/emi-calculator";
import { Details } from "./components/details/details";
function App() {
  return (
    <div className="container-fluid">
      <BrowserRouter>
        <header className="d-flex justify-content-around p-2 bg-dark text-white">
          <div className="fs-5 fw-bold">Shopper.</div>
          <div className="fs-6">
            <Link to="/" className="link-light text-decoration-none">
              Home
            </Link>
            <Link to="men" className="link-light mx-3 text-decoration-none">
              Men's Fashion
            </Link>
            <Link to="women" className="link-light mx-3 text-decoration-none">
              Women's Fashion
            </Link>
            <Link to="kids" className="link-light text-decoration-none mx-3">
              Kid's Fashion
            </Link>
            <Link to="emi" className="link-light text-decoration-none">
              EMI
            </Link>
          </div>

          <div>
            <span className="bi bi-person-fill"></span>
            <span className="bi bi-heart-fill mx-3"></span>
            <span className="bi bi-cart"></span>
          </div>
        </header>
        <section className="mt-4">
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <h1>Welcome to online shopping</h1>
                  <p>Men's | Women | Kid's Fashion</p>
                </div>
              }
            />
            <Route
              path="men"
              element={
                <div>
                  <h3>Men's Fashion</h3>
                  <img src="fashion-2.jpg" width="200" height="200" alt="" />
                </div>
              }
            />
            <Route
              path="women"
              element={
                <div>
                  <h3>Women's Fashion</h3>
                  <img src="fashion-3.jpg" width="200" height="200" alt="" />
                </div>
              }
            />
            <Route
              path="kids"
              element={
                <div>
                  <h3>Kid's Fashion</h3>
                  <img src="fashion-1.jpg" width="200" height="200" alt="" />
                </div>
              }
            />
            <Route path="emi" element={<EMICalculator />} />
            <Route
              path="*"
              element={
                <div>
                  <h3 className="text-warning">Looking for something?</h3>
                  <code>Sorry unable to find your request</code>
                </div>
              }
            />
            <Route path="details/:id/:name/:price" element={<Details />} />
          </Routes>
        </section>
      </BrowserRouter>
    </div>
  );
}

export default App;
