import "./ResumeTemplates.css";

import classicTemplate from "../assets/resumeTemplates/classic.png";

import modernTemplate from "../assets/resumeTemplates/modern.png";

import minimalTemplate from "../assets/resumeTemplates/minimal.png";

import professionalTemplate from "../assets/resumeTemplates/professional.png";

import polishedTemplate from "../assets/resumeTemplates/polished.jpg";

import elegantTemplate from "../assets/resumeTemplates/elegant.jpg";

import { useNavigate } from "react-router-dom";

function ResumeTemplates() {

  const navigate = useNavigate();

    const templates = [

    {
        id: "classic",

        name: "Classic",

        image: classicTemplate,

        docLink:
        "https://docs.google.com/document/d/1VthaNkDBH4yBQa77oNrx1USeY1pPQJg-/edit?usp=sharing&ouid=108336036689294818699&rtpof=true&sd=true"
    },

    {
        id: "modern",

        name: "Modern",

        image: modernTemplate,

        docLink:
        "https://docs.google.com/document/d/1yy35Zd3cO4q3ME5t1MjIDCaGT3193rxp/edit?usp=sharing&ouid=108336036689294818699&rtpof=true&sd=true"
    },

    {
        id: "minimal",

        name: "Minimal",

        image: minimalTemplate,

        docLink:
        "https://docs.google.com/document/d/16j-q8kNp8tzvSUrzDnw8QrwVXkl879Au/edit?usp=sharing&ouid=108336036689294818699&rtpof=true&sd=true"
    },

    {
        id: "professional",

        name: "Professional",

        image: professionalTemplate,

        docLink:
        "https://docs.google.com/document/d/1Em5DhDvXqzd6BY7yyi85zsGZABC0n5Qp/edit?usp=sharing&ouid=108336036689294818699&rtpof=true&sd=true"
    },

    {
        id: "polished",

        name: "Polished",

        image: polishedTemplate,

        docLink:
        "https://docs.google.com/document/d/1qzH7zAhB9MmfTu3cR0iRI854zbDyUU1P/edit?usp=sharing&ouid=108336036689294818699&rtpof=true&sd=true"
    },

    {
        id: "elegant",

        name: "Elegant",

        image: elegantTemplate,

        docLink:
        "https://docs.google.com/document/d/19oJJBUqr-AxvQ-FhRjHIwOVTlkJ_aNMC/edit?usp=sharing&ouid=108336036689294818699&rtpof=true&sd=true"
    }

    ];

    const handleTemplateSelect = (
    docLink
    ) => {

    if (!docLink) {

        alert(
        "Template link not available"
        );

        return;

    }

    window.open(
        docLink,
        "_blank"
    );


  };

  return (

    <div className="templates-page">

      {/* HEADER */}

      <div className="templates-header">

        <h1>
          Resume Templates
        </h1>

        <p>
          Choose a professional ATS-friendly
          resume template and customize it
          easily.
        </p>

      </div>

      {/* TEMPLATE GRID */}

      <div className="templates-grid">

        {templates.map((template) => (

          <div
            className="template-card"
            key={template.id}
          >

            {/* IMAGE */}

            <div className="template-image-wrapper">

              <img
                src={template.image}
                alt={template.name}
                className="template-image"
              />

              {/* OVERLAY */}

              <div className="template-overlay">

                <button

                  className="use-template-btn"

                  onClick={() =>
                      handleTemplateSelect(
                       template.docLink
                      )
                    }

                >

                  Edit & Download

                </button>

              </div>

            </div>

            {/* TEMPLATE NAME */}

            <div className="template-info">

              <h3>
                {template.name}
              </h3>

            </div>

          </div>

        ))}

      </div>
      {/* ==========================================
    COMING SOON TEXT
    ========================================== */}

      <div className="coming-soon-text">

      <p>

        More resume templates
        are coming soon.

     </p>

     </div>

    </div>

  );

}

export default ResumeTemplates;