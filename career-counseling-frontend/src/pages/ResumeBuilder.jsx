import { useState } from "react";
import "./ResumeBuilder.css";
import { useLocation } from "react-router-dom";

function ResumeBuilder() {
  const location = useLocation();
  const [selectedTemplate, setSelectedTemplate] =
  useState(

    location.state?.template || "Modern"

  );

  /* ==========================================
     PERSONAL INFO
  ========================================== */

  const [personalInfo, setPersonalInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    location: ""
  });

  /* ==========================================
     SUMMARY
  ========================================== */

  const [summary, setSummary] = useState("");

  const [summaryMode, setSummaryMode] =
  useState("standard");

  const [jobDescription, setJobDescription] =
  useState("");

  const [aiSkillsInput, setAiSkillsInput] =
  useState("");
  const [targetRole, setTargetRole] =
  useState("");

  const [experienceLevel, setExperienceLevel] =
  useState("");

  const [educationInput, setEducationInput] =
  useState("");


  /* ==========================================
   SKILLS
========================================== */

  const [skills, setSkills] = useState({

    technical: "",
    languages: "",
    soft: "",
    tools: ""

});  
  /* ==========================================
     GENERATE MODAL
  ========================================== */

  const [showExportModal, setShowExportModal] = useState(false);
  const [isGenerating, setIsGenerating] =
  useState(false);

const [generationProgress, setGenerationProgress] =
  useState(0);

  /* ==========================================
     EDUCATION
  ========================================== */

  const [education, setEducation] = useState([

    {
      school: "",
      field: "",
      degree: "",
      graduationDate: "",
      gpa: "",
      achievements: ""
    }

  ]);

  /* ==========================================
     EXPERIENCE
  ========================================== */

  const [experience, setExperience] = useState([

    {
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      overview: "",
      responsibilities: "",
      achievements: ""
    }

  ]);

  /* ==========================================
     PROJECTS
  ========================================== */

const [projects, setProjects] = useState([

  {
    name: "",
    technologies: "",
    overview: "",
    responsibilities: "",
    achievements: "",
    link: ""
  }

]);
  /* ==========================================
     CERTIFICATES
  ========================================== */
const [certificates, setCertificates] = useState([

  {
    certificateName: "",
    organization: "",
    issueDate: ""
  }

]);
  /* ==========================================
     HANDLE PERSONAL INFO
  ========================================== */

  const handlePersonalInfo = (e) => {

    setPersonalInfo({

      ...personalInfo,

      [e.target.name]: e.target.value

    });
  };

  /* ==========================================
     EDUCATION FUNCTIONS
  ========================================== */

  const addEducation = () => {

    setEducation([

      ...education,

      {
        school: "",
        field: "",
        degree: "",
        graduationDate: "",
        gpa: "",
        achievements: ""
      }

    ]);
  };

  const handleEducation = (
    index,
    field,
    value
  ) => {

    const updatedEducation =
      [...education];

    updatedEducation[index][field] =
      value;

    setEducation(updatedEducation);
  };

  /* ==========================================
     PROJECT FUNCTIONS
  ========================================== */

  const addProject = () => {

    setProjects([

      ...projects,

      {
        title: "",
        tech: "",
        description: ""
      }

    ]);
  };

  const handleProject = (index, e) => {

    const updatedProjects =
      [...projects];

    updatedProjects[index][e.target.name] =
      e.target.value;

    setProjects(updatedProjects);
  };

  /* ==========================================
     GENERATE RESUME
  ========================================== */

const generateResume = async (type) => {

  const resumeData = {

    type,

    fullName:
      personalInfo.fullName,

    email:
      personalInfo.email,

    phone:
      personalInfo.phone,

    linkedin:
      personalInfo.linkedin,

    github:
      personalInfo.github,

    location:
      personalInfo.location,

    summary,

    skills,

    experience,

    education,

    projects,

    certificates

  };

  console.log(
    "Sending Resume Data:",
    resumeData
  );

  try {

    const response = await fetch(

      "http://127.0.0.1:5000/generate-resume",

      {

        method: "POST",

        headers: {

          "Content-Type":
            "application/json"

        },

        body: JSON.stringify(
          resumeData
        )

      }

    );

    if (!response.ok) {

      throw new Error(
        "Resume generation failed"
      );

    }

    const blob =
      await response.blob();

    const url =
      window.URL.createObjectURL(
        blob
      );

    const a =
      document.createElement("a");

    a.href = url;

    a.download =
      type === "pdf"
      ? "Resume.pdf"
      : "Resume.docx";

    document.body.appendChild(a);

    a.click();

    a.remove();

    window.URL.revokeObjectURL(
      url
    );

    setShowExportModal(false);

  }

  catch (error) {

    console.error(
      "ERROR:",
      error
    );

    alert(
      "Resume generation failed. Check backend terminal."
    );

  }

};

  return (

    <div className="resume-builder-page">

      {/* HEADER */}

      <div className="resume-builder-header">

        <h1>
          AI Resume Builder
        </h1>

        <p>
          Create professional ATS-friendly resumes
          with AI-powered career guidance.
        </p>

      </div>

      {/* MAIN CONTAINER */}

      <div className="resume-builder-container">

        {/* TEMPLATE SECTION */}

        <div className="resume-section">

          <h2>
            Choose Resume Template
          </h2>

          <div className="template-grid">

            {[
              "Modern",
              "Professional",
              "Minimal",
              "Creative"
            ].map((template) => (

              <div

                key={template}

                className={
                  selectedTemplate === template
                    ? "template-card active-template"
                    : "template-card"
                }

                onClick={() =>
                  setSelectedTemplate(template)
                }

              >

                <h3>
                  {template}
                </h3>

              </div>

            ))}

          </div>

        </div>

        {/* PERSONAL INFO */}

        <div className="resume-section">

          <h2>
            Personal Information
          </h2>

          <div className="form-grid">

            {/* FULL NAME */}

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={personalInfo.fullName}
              required
              onChange={(e) => {

                const onlyLetters =
                  e.target.value.replace(
                    /[^A-Za-z\s]/g,
                    ""
                  );

                setPersonalInfo({

                  ...personalInfo,

                  fullName: onlyLetters

                });

              }}
            />

            {/* EMAIL */}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={personalInfo.email}
              required
              onChange={handlePersonalInfo}
            />

            {/* PHONE */}

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={personalInfo.phone}
              maxLength={10}
              required
              onChange={(e) => {

                const onlyNumbers =
                  e.target.value.replace(
                    /\D/g,
                    ""
                  );

                setPersonalInfo({

                  ...personalInfo,

                  phone: onlyNumbers

                });

              }}
            />

            {/* LINKEDIN */}

            <input
              type="url"
              name="linkedin"
              placeholder="LinkedIn Profile URL"
              value={personalInfo.linkedin}
              onChange={handlePersonalInfo}
            />

            {/* GITHUB */}

            <input
              type="url"
              name="github"
              placeholder="GitHub Profile URL"
              value={personalInfo.github}
              onChange={handlePersonalInfo}
            />

            {/* LOCATION */}

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={personalInfo.location}
              onChange={handlePersonalInfo}
            />

          </div>

        </div>

{/* ==========================================
    PROFESSIONAL SUMMARY
========================================== */}

<div className="resume-section">

  <h2>

    Professional Summary

  </h2>

  {/* TOGGLE BUTTONS */}

  <div className="summary-mode-toggle">

    <button

      className={
        summaryMode === "standard"
        ? "active-summary-mode"
        : ""
      }

      onClick={() =>
        setSummaryMode("standard")
      }

    >

      Standard

    </button>

    <button

      className={
        summaryMode === "ai"
        ? "active-summary-mode"
        : ""
      }

      onClick={() =>
        setSummaryMode("ai")
      }

    >

      AI Powered

    </button>

  </div>

  {/* =====================================
      STANDARD MODE
  ===================================== */}

  {summaryMode === "standard" && (

    <>

      <p className="summary-info">

        Write 2–4 short, energetic
        sentences about yourself.
        Describe your role,
        achievements, motivation,
        strengths and technical skills.

      </p>

      <textarea

        placeholder="Write your professional summary here..."

        value={summary}

        onChange={(e) =>
          setSummary(e.target.value)
        }

        rows="5"

      />

      {/* CHARACTER COUNT */}

      <div className="character-count">

        <span>

          {summary.length} Characters

        </span>

      </div>

      <p className="recruiter-tip">

        💡 Recruiter's Tip:
        Write 400–600 characters
        to increase interview chances
        and ATS compatibility.

      </p>

    </>

  )}

  {/* =====================================
      AI MODE
  ===================================== */}

  {summaryMode === "ai" && (

    <>

      <p className="summary-info">

        Let AI generate an ATS-friendly
        professional summary based on
        your job description and skills.

      </p>

      {/* TARGET ROLE */}

      <input

        type="text"

        placeholder="Enter Target Role (Example: Frontend Developer)"

        value={targetRole}

        onChange={(e) =>
          setTargetRole(e.target.value)
        }

      />

      {/* EXPERIENCE LEVEL */}

      <select

        value={experienceLevel}

        onChange={(e) =>
          setExperienceLevel(e.target.value)
        }

        className="experience-dropdown"

      >

        <option
          value=""
          disabled
          hidden
        >

          Select Experience Level

        </option>

        <option value="Fresher">

          Fresher

        </option>

        <option value="Intern">

          Intern

        </option>

        <option value="1-2 Years Experience">

          1–2 Years Experience

        </option>

        <option value="3-5 Years Experience">

          3–5 Years Experience

        </option>

        <option value="More Than 5 Years Experience">

          More Than 5 Years Experience

        </option>

      </select>

      {/* EDUCATION */}

      <input

        type="text"

        placeholder="Enter Education / Domain (Example: Computer Science Engineering)"

        value={educationInput}

        onChange={(e) =>
          setEducationInput(e.target.value)
        }

      />

      {/* JOB DESCRIPTION */}

      <textarea

        placeholder="Paste Job Description Here..."

        value={jobDescription}

        onChange={(e) =>
          setJobDescription(
            e.target.value
          )
        }

        rows="6"

      />

      {/* SKILLS */}

      <textarea

        placeholder="Enter Your Skills (Example: React, Python, Machine Learning)"

        value={aiSkillsInput}

        onChange={(e) =>
          setAiSkillsInput(
            e.target.value
          )
        }

        rows="3"

      />

      {/* AI BUTTON */}

      <button
        className="ai-summary-btn"
      >

        Generate AI Summary

      </button>

      {/* GENERATED SUMMARY */}

      <textarea

        placeholder="AI Generated Summary Will Appear Here..."

        value={summary}

        onChange={(e) =>
          setSummary(e.target.value)
        }

        rows="6"

      />

      {/* CHARACTER COUNT */}

      <div className="character-count">

        <span>

          {summary.length} Characters

        </span>

      </div>

      <p className="recruiter-tip">

        💡 AI analyzes job requirements,
        ATS keywords and your skills
        to generate an optimized summary.

      </p>

    </>

  )}

</div>
{/* ==========================================
    SKILLS
========================================== */}

<div className="resume-section">

  <h2>
    Skills
  </h2>


  <div className="form-grid">

    {/* TECHNICAL SKILLS */}

    <div className="textarea-group">

      <label>
        Technical Skills (one per line)
      </label>

      <textarea

        placeholder="React\nPython\nMachine Learning\nJava"

        value={skills.technical || ""}

        onChange={(e) => {

          setSkills({

            ...skills,

            technical: e.target.value

          });

        }}

      />

    </div>

    {/* =====================================
    ATS AI FEATURE
===================================== */}


    {/* LANGUAGES */}

    <div className="textarea-group">

      <label>
        Languages (one per line)
      </label>

      <textarea

        placeholder="English\nHindi\nBengali"

        value={skills.languages || ""}

        onChange={(e) => {

          setSkills({

            ...skills,

            languages: e.target.value

          });

        }}

      />

    </div>

    {/* SOFT SKILLS */}

    <div className="textarea-group">

      <label>
        Soft Skills (one per line)
      </label>

      <textarea

        placeholder="Leadership\nCommunication\nProblem Solving"

        value={skills.soft || ""}

        onChange={(e) => {

          setSkills({

            ...skills,

            soft: e.target.value

          });

        }}

      />

    </div>

    {/* TOOLS & TECHNOLOGIES */}

    <div className="textarea-group">

      <label>
        Tools & Technologies (one per line)
      </label>

      <textarea

        placeholder="VS Code\nGitHub\nDocker\nFigma"

        value={skills.tools || ""}

        onChange={(e) => {

          setSkills({

            ...skills,

            tools: e.target.value

          });

        }}

      />

    </div>

  </div>

  {/* =====================================
    AI ATS ANALYSIS
===================================== */}

<div
  className={
    summaryMode === "standard"
      ? "ats-analysis-section disabled-ats-section"
      : "ats-analysis-section"
  }
>

  <div className="ats-analysis-header">

    <h3>

      AI Skill Analysis

    </h3>

    <p>

      Analyze ATS keywords,
      missing skills and
      optimization opportunities
      based on the job description.

    </p>

  </div>

  {/* BUTTON */}

  <button

    className="ats-analysis-btn"

    disabled={
      summaryMode === "standard"
    }

  >

    Analyze ATS Skills

  </button>

  {/* DISABLED MESSAGE */}

  {summaryMode === "standard" && (

    <div className="ats-disabled-note">

      Use the AI Powered
      Professional Summary mode
      to enable ATS analysis.

    </div>

  )}

</div>
<div className="ats-result-box">

  <div className="ats-empty-state">

    <h4>

      ATS Analysis Results

    </h4>

    <p>

      Analyze your skills and
      job description to view:

    </p>

    <ul>

      <li>
        Mentioned Keywords
      </li>

      <li>
        Missing Skills
      </li>

      <li>
        ATS Optimization Suggestions
      </li>

    </ul>

    {/* PLACEHOLDER BOXES */}

    <div className="ats-placeholder-grid">

      <div className="ats-placeholder-card">

        <div className="placeholder-title"></div>

        <div className="placeholder-tags">

          <span></span>
          <span></span>
          <span></span>

        </div>

      </div>

      <div className="ats-placeholder-card">

        <div className="placeholder-title"></div>

        <div className="placeholder-tags">

          <span></span>
          <span></span>
          <span></span>

        </div>

      </div>

    </div>

  </div>

</div>

</div>



        {/* EDUCATION */}

        <div className="resume-section">

          <div className="section-title-row">

            <h2>
              Education
            </h2>

            <button
              className="add-btn"
              onClick={addEducation}
            >
              Add Education
            </button>

          </div>

          {education.map((edu, index) => (

            <div
              className="experience-card"
              key={index}
            >

              <div className="experience-header">

                <h3>
                  Education {index + 1}
                </h3>

              </div>

              <div className="form-grid">

                <div>

                  <label>
                    School/University
                  </label>

                  <input
                    type="text"
                    placeholder="Enter school/university"
                    value={edu.school}
                    onChange={(e) =>
                      handleEducation(
                        index,
                        "school",
                        e.target.value
                      )
                    }
                  />

                </div>

                <div>

                  <label>
                    Field of Study
                  </label>

                  <input
                    type="text"
                    placeholder="Enter field of study"
                    value={edu.field}
                    onChange={(e) =>
                      handleEducation(
                        index,
                        "field",
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>

              <div
                className="form-grid"
                style={{ marginTop: "20px" }}
              >

                <div>

                  <label>
                    Degree
                  </label>

                  <input
                    type="text"
                    placeholder="Enter degree"
                    value={edu.degree}
                    onChange={(e) =>
                      handleEducation(
                        index,
                        "degree",
                        e.target.value
                      )
                    }
                  />

                </div>

                <div>

                  <label>
                    Graduation Date
                  </label>

                  <input
                    type="date"
                    value={edu.graduationDate}
                    onChange={(e) =>
                      handleEducation(
                        index,
                        "graduationDate",
                        e.target.value
                      )
                    }
                  />

                </div>

              </div>

              <div
                className="textarea-group"
                style={{ marginTop: "20px" }}
              >

                <label>
                  GPA (optional)
                </label>

                <input
                  type="text"
                  placeholder="Enter GPA"
                  value={edu.gpa}
                  onChange={(e) =>
                    handleEducation(
                      index,
                      "gpa",
                      e.target.value
                    )
                  }
                />

              </div>

              <div className="textarea-group">

                <label>
                  Achievements & Activities
                </label>

                <textarea

                  placeholder="Enter achievements"

                  value={edu.achievements}

                  onChange={(e) =>
                    handleEducation(
                      index,
                      "achievements",
                      e.target.value
                    )
                  }

                />

              </div>

              <button

                className="remove-btn"

                onClick={() => {

                  const updatedEducation =
                    education.filter(
                      (_, i) => i !== index
                    );

                  setEducation(
                    updatedEducation
                  );

                }}

              >

                Remove Education

              </button>

            </div>

          ))}

        </div>

 {/* ==========================================
    WORK EXPERIENCE
========================================== */}

<div className="resume-section">

  {/* HEADER */}

  <div className="section-title-row">

    <h2>
      Work Experience
    </h2>

    <button
      className="add-btn"
      onClick={() => {

        setExperience([

          ...experience,

          {
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            overview: "",
            responsibilities: "",
            achievements: ""
          }

        ]);

      }}
    >
      Add Experience
    </button>

  </div>

  {/* EXPERIENCE FORMS */}

  {experience.map((exp, index) => (

    <div
      className="experience-card"
      key={index}
    >

      {/* EXPERIENCE TITLE */}

      <div className="experience-header">

        <h3>
          Experience {index + 1}
        </h3>

      </div>

      {/* COMPANY + START DATE */}

      <div className="form-grid">

        <div>

          <label>
            Company Name
          </label>

          <input
            type="text"
            placeholder="Enter company name"
            value={exp.company}
            onChange={(e) => {

              const updatedExperience =
                [...experience];

              updatedExperience[index]
                .company =
                e.target.value;

              setExperience(
                updatedExperience
              );

            }}
          />

        </div>

        <div>

          <label>
            Start Date
          </label>

          <input
            type="date"
            value={exp.startDate}
            onChange={(e) => {

              const updatedExperience =
                [...experience];

              updatedExperience[index]
                .startDate =
                e.target.value;

              setExperience(
                updatedExperience
              );

            }}
          />

        </div>

      </div>

      {/* POSITION + END DATE */}

      <div
        className="form-grid"
        style={{ marginTop: "20px" }}
      >

        <div>

          <label>
            Position
          </label>

          <input
            type="text"
            placeholder="Enter your role"
            value={exp.position}
            onChange={(e) => {

              const updatedExperience =
                [...experience];

              updatedExperience[index]
                .position =
                e.target.value;

              setExperience(
                updatedExperience
              );

            }}
          />

        </div>

        <div>

          <label>
            End Date
          </label>

          <input
            type="date"
            value={exp.endDate}
            onChange={(e) => {

              const updatedExperience =
                [...experience];

              updatedExperience[index]
                .endDate =
                e.target.value;

              setExperience(
                updatedExperience
              );

            }}
          />

        </div>

      </div>

      {/* ROLE OVERVIEW */}

      <div className="textarea-group">

        <label>
          Role Overview
        </label>

        <textarea

          placeholder="Describe your role overview..."

          value={exp.overview}

          onChange={(e) => {

            const updatedExperience =
              [...experience];

            updatedExperience[index]
              .overview =
              e.target.value;

            setExperience(
              updatedExperience
            );

          }}

        />

      </div>

      {/* RESPONSIBILITIES */}

      <div className="textarea-group">

        <label>
          Key Responsibilities
        </label>

        <textarea

          placeholder="Enter responsibilities (one per line)"

          value={exp.responsibilities}

          onChange={(e) => {

            const updatedExperience =
              [...experience];

            updatedExperience[index]
              .responsibilities =
              e.target.value;

            setExperience(
              updatedExperience
            );

          }}

        />

      </div>

      {/* ACHIEVEMENTS */}

      <div className="textarea-group">

        <label>
          Key Achievements
        </label>

        <textarea

          placeholder="Enter achievements (one per line)"

          value={exp.achievements}

          onChange={(e) => {

            const updatedExperience =
              [...experience];

            updatedExperience[index]
              .achievements =
              e.target.value;

            setExperience(
              updatedExperience
            );

          }}

        />

      </div>

      {/* REMOVE BUTTON */}

      <button

        className="remove-btn"

        onClick={() => {

          const updatedExperience =
            experience.filter(
              (_, i) => i !== index
            );

          setExperience(
            updatedExperience
          );

        }}

      >

        Remove Experience

      </button>

    </div>

  ))}

</div>

{/* ==========================================
    PROJECTS
========================================== */}

<div className="resume-section">

  {/* HEADER */}

  <div className="section-title-row">

    <h2>
      Projects
    </h2>

    <button
      className="add-btn"
      onClick={() => {

        setProjects([

          ...projects,

          {
            name: "",
            technologies: "",
            overview: "",
            responsibilities: "",
            achievements: "",
            link: ""
          }

        ]);

      }}
    >
      Add Project
    </button>

  </div>

  {/* PROJECT FORMS */}

  {projects.map((project, index) => (

    <div
      className="experience-card"
      key={index}
    >

      {/* PROJECT TITLE */}

      <div className="experience-header">

        <h3>
          Project {index + 1}
        </h3>

      </div>

      {/* PROJECT NAME */}

      <div className="textarea-group">

        <label>
          Project Name
        </label>

        <input
          type="text"
          placeholder="Enter project name"
          value={project.name}
          onChange={(e) => {

            const updatedProjects =
              [...projects];

            updatedProjects[index]
              .name =
              e.target.value;

            setProjects(
              updatedProjects
            );

          }}
        />

      </div>

      {/* TECHNOLOGIES */}

      <div className="textarea-group">

        <label>
          Technologies Used
        </label>

        <input
          type="text"
          placeholder="React, Python, Flask, MongoDB"
          value={project.technologies}
          onChange={(e) => {

            const updatedProjects =
              [...projects];

            updatedProjects[index]
              .technologies =
              e.target.value;

            setProjects(
              updatedProjects
            );

          }}
        />

      </div>

      {/* OVERVIEW */}

      <div className="textarea-group">

        <label>
          Project Overview
        </label>

        <textarea

          placeholder="Describe the project overview..."

          value={project.overview}

          onChange={(e) => {

            const updatedProjects =
              [...projects];

            updatedProjects[index]
              .overview =
              e.target.value;

            setProjects(
              updatedProjects
            );

          }}

        />

      </div>

      {/* RESPONSIBILITIES */}

      <div className="textarea-group">

        <label>
          Key Responsibilities
        </label>

        <textarea

          placeholder="Enter responsibilities (one per line)"

          value={project.responsibilities}

          onChange={(e) => {

            const updatedProjects =
              [...projects];

            updatedProjects[index]
              .responsibilities =
              e.target.value;

            setProjects(
              updatedProjects
            );

          }}

        />

      </div>

      {/* ACHIEVEMENTS */}

      <div className="textarea-group">

        <label>
          Key Achievements
        </label>

        <textarea

          placeholder="Enter achievements (one per line)"

          value={project.achievements}

          onChange={(e) => {

            const updatedProjects =
              [...projects];

            updatedProjects[index]
              .achievements =
              e.target.value;

            setProjects(
              updatedProjects
            );

          }}

        />

      </div>

      {/* PROJECT LINK */}

      <div className="textarea-group">

        <label>
          Project Link (optional)
        </label>

        <input
          type="url"
          placeholder="https://github.com/..."
          value={project.link}
          onChange={(e) => {

            const updatedProjects =
              [...projects];

            updatedProjects[index]
              .link =
              e.target.value;

            setProjects(
              updatedProjects
            );

          }}
        />

      </div>

      {/* REMOVE BUTTON */}

      <button

        className="remove-btn"

        onClick={() => {

          const updatedProjects =
            projects.filter(
              (_, i) => i !== index
            );

          setProjects(
            updatedProjects
          );

        }}

      >

        Remove Project

      </button>

    </div>

  ))}

</div>

{/* ==========================================
    CERTIFICATES
========================================== */}

<div className="resume-section">

  <div className="section-title-row">

    <h2>
      Certificates
    </h2>

    <button
      className="add-btn"
      onClick={() => {

        setCertificates([

          ...certificates,

          {
            certificateName: "",
            organization: "",
            issueDate: ""
          }

        ]);

      }}
    >
      Add Certificate
    </button>

  </div>

  {certificates.map((certificate, index) => (

    <div
      className="experience-card"
      key={index}
    >

      {/* CERTIFICATE TITLE */}

      <div className="experience-header">

        <h3>
          Certificate {index + 1}
        </h3>

      </div>

      {/* CERTIFICATE NAME */}

      <div className="textarea-group">

        <label>
          Certificate Name
        </label>

        <input
          type="text"
          placeholder="Enter certificate name"
          value={certificate.certificateName}
          onChange={(e) => {

            const updatedCertificates =
              [...certificates];

            updatedCertificates[index]
              .certificateName =
              e.target.value;

            setCertificates(
              updatedCertificates
            );

          }}
        />

      </div>

      {/* ORGANIZATION */}

      <div className="textarea-group">

        <label>
          Issued By Organization
        </label>

        <input
          type="text"
          placeholder="Google, Coursera, IBM..."
          value={certificate.organization}
          onChange={(e) => {

            const updatedCertificates =
              [...certificates];

            updatedCertificates[index]
              .organization =
              e.target.value;

            setCertificates(
              updatedCertificates
            );

          }}
        />

      </div>

      {/* DATE */}

      <div className="textarea-group">

        <label>
          Issue Date (optional)
        </label>

        <input
          type="date"
          value={certificate.issueDate}
          onChange={(e) => {

            const updatedCertificates =
              [...certificates];

            updatedCertificates[index]
              .issueDate =
              e.target.value;

            setCertificates(
              updatedCertificates
            );

          }}
        />

      </div>

      {/* REMOVE BUTTON */}

      <button

        className="remove-btn"

        onClick={() => {

          const updatedCertificates =
            certificates.filter(
              (_, i) => i !== index
            );

          setCertificates(
            updatedCertificates
          );

        }}

      >

        Remove Certificate

      </button>

    </div>

  ))}

</div>
        {/* GENERATE BUTTON */}

        <button
          className="generate-btn"
          onClick={() => {

  setIsGenerating(true);

  setGenerationProgress(0);

  let progress = 0;

  const interval = setInterval(() => {

    progress += 1;

    setGenerationProgress(progress);

    if (progress >= 100) {

      clearInterval(interval);

      setTimeout(() => {

        setIsGenerating(false);

        setShowExportModal(true);

      }, 500);

    }

  }, 45);

}}
        >

          Generate Resume

        </button>

      </div>
      {/* =====================================
    EXPORT MODAL
===================================== */}

{showExportModal && (

  <div className="export-modal-overlay">

    <div className="export-modal">

      <h3>
        Your ATS-friendly resume
        is ready to download.
      </h3>

      <p>
        Choose your preferred format
      </p>

      <div className="export-buttons">

        <button
          className="pdf-btn"
          onClick={() => {
            generateResume("pdf");
          }}
        >
          Download PDF
        </button>

        <button
          className="docx-btn"
          onClick={() => {
            generateResume("docx");
          }}
        >
          Download DOCX
        </button>

      </div>

      <button
        className="close-modal-btn"
        onClick={() =>
          setShowExportModal(false)
        }
      >
        Close
      </button>

    </div>

  </div>

  )}

  {/* =====================================
    AI GENERATION LOADER
===================================== */}

{isGenerating && (

  <div className="ai-loader-overlay">

    <div className="ai-loader-box">

    <div className="ai-loader-animation">

    <div className="ai-core"></div>

    <div className="ai-ring"></div>

    <div className="ai-ring delay-ring"></div>

  </div>

      <h2>

        Generating Your Resume Using AI

      </h2>

      <p>

        Please wait while our AI
        creates your professional
        ATS-friendly resume...

      </p>

      <div className="progress-container">

        <div
          className="progress-bar"
          style={{
            width:
              `${generationProgress}%`
          }}
        />

      </div>

      <span>

        {generationProgress}%

      </span>

    </div>

  </div>

)}


  </div>

  );

}

export default ResumeBuilder;