import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./uploadresume.css";

function UploadResume() {

  const [resumeFile, setResumeFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [showJDPopup, setShowJDPopup] = useState(false);

  const [jobDescription, setJobDescription] = useState("");

  const [showLoader, setShowLoader] = useState(false);

  const [progress, setProgress] = useState(0);

  const [loadingText, setLoadingText] = useState(
    "Uploading resume..."
  );

  const fileInputRef = useRef(null);

  const navigate = useNavigate();

  // =====================================
  // OPEN FILE PICKER
  // =====================================

  const openFilePicker = () => {

    fileInputRef.current.click();
  };

  // =====================================
  // HANDLE FILE CHANGE
  // =====================================

  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      setResumeFile(file);
    }
  };

  // =====================================
  // HANDLE DROP
  // =====================================

  const handleDrop = (e) => {

    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if (file) {

      setResumeFile(file);
    }
  };

  // =====================================
  // OPEN JD POPUP
  // =====================================

  const handleAnalyzeClick = () => {

    if (!resumeFile) {

      alert("Please upload a resume first");

      return;
    }

    setShowJDPopup(true);
  };

  // =====================================
  // PROGRESS BAR EFFECT
  // =====================================

  useEffect(() => {

    if (showLoader) {

      let currentProgress = 0;

      const interval = setInterval(() => {

        currentProgress += 10;

        setProgress(currentProgress);

        if (currentProgress <= 20) {

          setLoadingText(
            "Uploading resume..."
          );
        }

        else if (currentProgress <= 40) {

          setLoadingText(
            "Extracting resume data..."
          );
        }

        else if (currentProgress <= 60) {

          setLoadingText(
            "AI analyzing skills..."
          );
        }

        else if (currentProgress <= 80) {

          setLoadingText(
            "Matching career roles..."
          );
        }

        else {

          setLoadingText(
            "Preparing dashboard..."
          );
        }

        if (currentProgress >= 100) {

          clearInterval(interval);
        }

      }, 300);

      return () => clearInterval(interval);
    }

  }, [showLoader]);

  // =====================================
  // ANALYZE RESUME
  // =====================================

  const handleAnalyze = async () => {

    setShowJDPopup(false);

    setShowLoader(true);

    setLoading(true);

    try {

      sessionStorage.clear();

      const formData = new FormData();

      formData.append("resume", resumeFile);

      // OPTIONAL JOB DESCRIPTION

      if (jobDescription.trim() !== "") {

        formData.append(
          "job_description",
          jobDescription
        );
      }

      const response = await fetch(
        "http://127.0.0.1:5000/predict",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {

        alert(data.error || "Resume analysis failed");

        setLoading(false);

        setShowLoader(false);

        return;
      }

      // WAIT UNTIL PROGRESS COMPLETES

      setTimeout(() => {

        sessionStorage.setItem(
          "resumeData",
          JSON.stringify({

            prediction:
              data.predicted_role || "",

            suggested_roles:
              data.top_predictions || [],

            resume_preview:
              data.resume_preview || "",

            skills:
              data.skills || [],

            name:
              data.name || "",

            email:
              data.email || "",

            mobile_number:
              data.mobile_number || "",

            degree:
              data.degree || [],

            experience:
              data.experience || [],

            total_pages:
              data.total_pages || 0,

            ats_score:
              data.ats_score || null,

            semantic_similarity:
              data.semantic_similarity || null,

            missing_skills:
              data.missing_skills || [],

            has_jd:
              jobDescription.trim() !== ""

          })
        );

        setLoading(false);

        setShowLoader(false);

        navigate("/dashboard");

      }, 3500);

    } catch (error) {

      console.error(error);

      setLoading(false);

      setShowLoader(false);

      alert("Failed to analyze resume");
    }
  };

  return (

    <div className="upload-page">

      {/* =====================================
          AI LOADER
      ===================================== */}

      {showLoader && (

        <div className="loader-overlay">

          <div className="loader-box">

            <div className="loader-spinner"></div>

            <h2>AI Resume Analysis</h2>

            <p>{loadingText}</p>

            <div className="progress-bar-container">

              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              ></div>

            </div>

            <span className="progress-text">

              {progress}%

            </span>

          </div>

        </div>

      )}

      {/* =====================================
          JD POPUP
      ===================================== */}

      {showJDPopup && (

        <div className="jd-popup-overlay">

          <div className="jd-popup-box">

            <h2>
              Add Job Description
              <span className="optional-text">
                (Optional)
              </span>
            </h2>

            <p>
              Paste the job description to unlock
              ATS compatibility analysis and
              advanced AI matching insights.
            </p>

            <textarea
              placeholder="Paste job description here..."
              value={jobDescription}
              onChange={(e) =>
                setJobDescription(e.target.value)
              }
            />

            <div className="jd-popup-buttons">

              <button
                className="skip-btn"
                onClick={handleAnalyze}
              >
                Skip
              </button>

              <button
                className="analyze-jd-btn"
                onClick={handleAnalyze}
              >
                Analyze Resume
              </button>

            </div>

          </div>

        </div>

      )}

      <div className="upload-wrapper">

        {/* LEFT TEXT SECTION */}

        <div className="upload-content">

          <h1>
            Smart AI Resume Checker
          </h1>

          <p>Will your resume land the job?</p>

          <p>
            Upload your resume and find out instantly with AI-powered feedback,
            ATS analysis, skill insights,
            and personalized career
            recommendations.
          </p>

        </div>

        {/* UPLOAD CARD */}

        <div className="upload-card-new">

          {/* Upload Area */}

          <div
            className="upload-dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={openFilePicker}
          >
            <div className="privacy-badge">

              🔒 100% Privacy

            </div>

            <div className="upload-circle">

              ⬆

            </div>

            <h3>
              Drop your resume here
            </h3>

            <p className="browse-text">

              or click to browse

            </p>

            <p className="file-info">

              PDF, DOC, DOCX accepted

            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              hidden
            />

          </div>

          {/* FILE NAME */}

          {resumeFile && (

            <div className="selected-file">

              ✅ {resumeFile.name}

            </div>

          )}

          {/* FEATURES */}

          <div className="upload-features">

            <p> ✔️ Instant AI-powered feedback</p>

            <p> ✔️ Smart keyword optimization</p>

            <p> ✔️ ATS compatibility analysis</p>

          </div>

          {/* BUTTON */}

          <button
            className="analyze-btn"
            onClick={handleAnalyzeClick}
            disabled={loading}
          >

            {loading
              ? "Analyzing Resume..."
              : "Scan My Resume Now"}

          </button>

        </div>

      </div>

    </div>
  );
}

export default UploadResume;