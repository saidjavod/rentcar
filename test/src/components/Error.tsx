import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className="container d-flex flex-column align-items-center justify-content-center vh-100 text-center">
      <div className="mb-4"></div>

      <div className="error-content p-5 shadow-lg rounded-4 bg-light">
        <img
          src="/error.png"
          alt="Error page image"
          style={{
            maxWidth: "200px",
            width: "100%",
            height: "auto",
            borderRadius: "25px",
          }}
        />
        <hr />
        <h1 className="display-4 fw-bold text-dark mb-3">
          404 <span className="text-danger">:(</span>
        </h1>
        <hr />
        <h2
          className="mb-4 text-secondary text-uppercase"
          style={{ letterSpacing: "2px" }}
        >
          Page not found!
        </h2>

        <hr className="w-50 mx-auto" />

        <p className="lead text-muted my-4">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link
          className="btn btn-dark btn-lg px-5 py-3 rounded-pill shadow-sm hover-shadow transition"
          to="/"
        >
          <i className="bi bi-house-door me-2"></i> BACK TO LOGIN
        </Link>
      </div>

      <style>{`
        .hover-shadow:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
        }
        .transition {
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default Error;
