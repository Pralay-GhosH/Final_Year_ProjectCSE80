import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {

  // =====================================
  // STATES
  // =====================================

  const [prediction, setPrediction] = useState("");
  const [suggestedRoles, setSuggestedRoles] = useState([]);
  const [resumePreview, setResumePreview] = useState("");
  const [skills, setSkills] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [degree, setDegree] = useState([]);
  const [experience, setExperience] = useState([]);
  const [totalPages, setTotalPages] = useState(0);

  const [hasUploaded, setHasUploaded] = useState(false);

  // =====================================
  // LOAD DATA ONLY FROM SESSION STORAGE
  // =====================================

  useEffect(() => {

    const storedData = sessionStorage.getItem("resumeData");

    if (storedData) {

      const data = JSON.parse(storedData);

      // =====================================
      // MAIN DATA
      // =====================================

      setPrediction(
        data.prediction || "Software Engineer"
      );

      setSuggestedRoles(
        data.suggested_roles || []
      );

      setSkills(
        data.skills || []
      );

      setResumePreview(
        data.resume_preview || ""
      );

      // =====================================
      // OPTIONAL DATA
      // =====================================

      setName(
        data.name || ""
      );

      setEmail(
        data.email || ""
      );

      setMobile(
        data.mobile_number || ""
      );

      setDegree(
        data.degree || []
      );

      setExperience(
        data.experience || []
      );

      setTotalPages(
        data.total_pages || 0
      );

      setHasUploaded(true);
      setTimeout(() => {

      sessionStorage.removeItem("resumeData");

      }, 100);

      // =====================================
      // CLEAR DATA AFTER LOADING
      // =====================================

    } else {

      setHasUploaded(false);

    }

  }, []);

  // =====================================
  // UI
  // =====================================

  return (

    <div className="dashboard-page">

      <div className="dashboard-container">

        {/* ===================================== */}
        {/* HEADER */}
        {/* ===================================== */}

        <div className="dashboard-header">

          <h1>Career Dashboard</h1>

          <p>
            AI-powered resume analysis and
            career recommendations.
          </p>

        </div>

        {/* ===================================== */}
        {/* EMPTY STATE */}
        {/* ===================================== */}

        {!hasUploaded ? (

          <div className="empty-state">

            <h2>
              No Dashboard Insights Available
            </h2>

            <p>
              Upload your resume to unlock
              AI-powered analytics, career
              predictions, skill insights,
              and personalized recommendations.
            </p>

          </div>

        ) : (

          <>

            {/* ===================================== */}
            {/* DASHBOARD GRID */}
            {/* ===================================== */}

            <div className="dashboard-grid">

              {/* ===================================== */}
              {/* RESUME INFO */}
              {/* ===================================== */}

              <div className="dashboard-card">

                <p className="upload-main-text">
                  👤 Resume Information
                </p>

                <div className="info-text">

                  <p>
                    <strong>Name:</strong>{" "}
                    {name || "Not Found"}
                  </p>

                  <p>
                    <strong>Email:</strong>{" "}
                    {email || "Not Found"}
                  </p>

                  <p>
                    <strong>Mobile:</strong>{" "}
                    {mobile || "Not Found"}
                  </p>

                  <p>
                    <strong>Total Pages:</strong>{" "}
                    {totalPages || 0}
                  </p>

                </div>

              </div>

              {/* ===================================== */}
              {/* PREDICTED ROLE */}
              {/* ===================================== */}

              <div className="dashboard-card">

                <p className="upload-main-text">
                  🎯 Predicted Career Role
                </p>

                <p className="prediction-text">
                  {prediction}
                </p>

              </div>

            
            {/* ===================================== */}
            {/* SUGGESTED ROLES */}
            {/* ===================================== */}

            <div className="dashboard-card">

              <p className="upload-main-text">
                🔍 Suggested Career Roles
              </p>

              <div className="tag-container">

                {suggestedRoles.length > 0 ? (

                  suggestedRoles.map((item, index) => (

                    <div
                      key={index}
                      className="prediction-role-card"
                    >

                      <span className="skill-tag">
                        {item.role}
                      </span>

                      <span className="prediction-score">
                        {item.score}%
                      </span>

                    </div>

                  ))

                ) : (

                  <p>
                    No suggested roles found
                  </p>

                )}

              </div>

            </div>

              {/* ===================================== */}
              {/* SKILLS */}
              {/* ===================================== */}

              <div className="dashboard-card">

                <p className="upload-main-text">
                  🛠 Extracted Skills
                </p>

                <div className="tag-container">

                  {skills.length > 0 ? (

                    skills.map((skill, index) => (

                      <span
                        key={index}
                        className="skill-tag skill-green"
                      >
                        {skill}
                      </span>

                    ))

                  ) : (

                    <p>
                      No skills detected
                    </p>

                  )}

                </div>

              </div>

              {/* ===================================== */}
              {/* EDUCATION */}
              {/* ===================================== */}

              <div className="dashboard-card">

                <p className="upload-main-text">
                  🎓 Education
                </p>

                <ul className="dashboard-list">

                  {degree.length > 0 ? (

                    degree.map((deg, index) => (

                      <li key={index}>
                        {deg}
                      </li>

                    ))

                  ) : (

                    <li>
                      No education found
                    </li>

                  )}

                </ul>

              </div>

              {/* ===================================== */}
              {/* EXPERIENCE */}
              {/* ===================================== */}

              <div className="dashboard-card">

                <p className="upload-main-text">
                  💼 Experience
                </p>

                <ul className="dashboard-list">

                  {experience.length > 0 ? (

                    experience.map((exp, index) => (

                      <li key={index}>
                        {exp}
                      </li>

                    ))

                  ) : (

                    <li>
                      No experience found
                    </li>

                  )}

                </ul>

              </div>

            </div>

            {/* ===================================== */}
            {/* RESUME PREVIEW */}
            {/* ===================================== */}

            {resumePreview && (

              <div className="dashboard-card full-width-card">

                <p className="upload-main-text">
                  📄 Resume Preview
                </p>

                <div className="resume-preview">
                  {resumePreview}
                </div>

              </div>

            )}

          </>

        )}

      </div>

    </div>

  );
}

export default Dashboard;