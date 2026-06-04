import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Project Info */}
          <div>
            <h3>CareerCounsel AI</h3>
            <p>
              An AI-powered career counseling platform that analyzes resumes,
              extracts skills using NLP, and recommends suitable career paths
              using machine learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/upload">Upload Resume</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>

          {/* Technology */}
          <div>
            <h3>Technology</h3>
            <p>Machine Learning</p>
            <p>Natural Language Processing</p>
            <p>React & Vite</p>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} CareerCounsel AI · Final Year Project
        </div>
      </div>
    </footer>
  );
}

export default Footer;
