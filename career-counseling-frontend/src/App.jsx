import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* Pages */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UploadResume from "./pages/UploadResume";
import Dashboard from "./pages/Dashboard";
import Pricing from "./pages/Pricing";
import About from "./pages/AboutUs"; // 🔥 ADD THIS
import ResumeBuilder from "./pages/ResumeBuilder";
import ResumeTemplates from "./pages/ResumeTemplates";

/* Components */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <div className="app-layout">
        
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <div className="app-content">
          <Routes>

            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} /> {/* 🔥 FIX */}
            <Route path="/resume-builder" element={<ResumeBuilder />} />
            <Route path="/resume-templates" element={<ResumeTemplates />} />

            {/* Resume Flow */}
            <Route path="/upload" element={<UploadResume />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* 404 Fallback */}
            <Route
              path="*"
              element={
                <div className="page">
                  <div className="container">
                    <h2>404 - Page Not Found</h2>
                    <p>Oops! The page you are looking for does not exist.</p>
                  </div>
                </div>
              }
            />

          </Routes>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;