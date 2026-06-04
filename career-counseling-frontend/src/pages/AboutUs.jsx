import {
  FaLinkedin,
  FaGithub,
  FaEnvelope
} from "react-icons/fa";

import "./AboutUs.css";

function AboutUs() {

  const teamMembers = [

    {
      name: "Pralay Ghosh",

      role:
        "Project Lead • Full Stack Developer • AI Integration & UI/UX Designer",

      linkedin:
        "https://www.linkedin.com/in/pralay-ghosh",

      github:
        "https://github.com/Pralay-GhosH",

      email:
        "mailto:ghoshpralay110204@gmail.com",

      work: [
        "Complete website development",
        "Frontend & Backend integration",
        "AI/ML system implementation",
        "Dashboard & Resume Analyzer development",
        "Modern UI/UX design",
        "Project architecture and feature planning"
      ]
    },

    {
      name: "Kankan Sardar",

      role:
        "Machine Learning & Dataset Engineer",

      linkedin:
        "https://linkedin.com/",

      github:
        "https://github.com/",

      email:
        "mailto:kankan@gmail.com",

      work: [
        "Dataset collection",
        "Data annotation and preprocessing",
        "ML workflow assistance",
        "Testing and validation"
      ]
    },

    {
      name: "Sneha Sahoo",

      role:
        "Research & Documentation Support",

      linkedin:
        "https://linkedin.com/",

      github:
        "https://github.com/",

      email:
        "mailto:sneha@gmail.com",

      work: [
        "Project research",
        "Documentation preparation",
        "Workflow analysis",
        "Presentation support"
      ]
    },

    {
      name: "Srestanshu Ghosh",

      role:
        "Research & Documentation Support",

      linkedin:
        "https://linkedin.com/",

      github:
        "https://github.com/",

      email:
        "mailto:srestanshu@gmail.com",

      work: [
        "Project research",
        "Documentation preparation",
        "Workflow analysis",
        "Presentation support"
      ]
    },

    {
      name: "Soumobrata Chatterjee",

      role:
        "Testing & Quality Assurance",

      linkedin:
        "https://linkedin.com/",

      github:
        "https://github.com/",

      email:
        "mailto:soumobrata@gmail.com",

      work: [
        "System testing",
        "Bug analysis",
        "UI feedback and improvements",
        "Performance testing"
      ]
    }

  ];

  return (

    <div className="about-page">

      <div className="about-container">

        {/* HEADER */}

        <div className="about-header">

          <h1>
            Meet Our Team
          </h1>

          <p>
            The passionate team behind
            NaukriSathi working together
            to build an AI-powered career
            guidance platform for students
            and job seekers.
          </p>

        </div>

        {/* TEAM GRID */}

        <div className="team-grid">

          {teamMembers.map((member, index) => (

            <div
              className="team-card"
              key={index}
            >

              {/* AVATAR */}

              <div className="team-avatar">

                {member.name.charAt(0)}

              </div>

              {/* NAME */}

              <h2>
                {member.name}
              </h2>

              {/* ROLE */}

              <h4>
                {member.role}
              </h4>

              {/* SOCIAL LINKS */}

              <div className="social-links">

                {/* LINKEDIN */}

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="linkedin"
                >
                  <FaLinkedin />
                </a>

                {/* GITHUB */}

                <a
                  href={member.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github"
                >
                  <FaGithub />
                </a>

                {/* EMAIL */}

                <a
                  href={member.email}
                  className="email"
                >
                  <FaEnvelope />
                </a>

              </div>

              {/* WORK LIST */}

              <ul>

                {member.work.map(
                  (item, i) => (

                    <li key={i}>
                      {item}
                    </li>

                  )
                )}

              </ul>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default AboutUs;