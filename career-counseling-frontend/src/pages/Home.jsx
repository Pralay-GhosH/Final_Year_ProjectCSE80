import { useNavigate } from "react-router-dom";
import { useState } from "react";
import heroImage from "../assets/hero_home1.png";

function Home() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is NaukriSathi?",
      answer:
        "NaukriSathi is an AI-powered career guidance platform that analyzes resumes and recommends suitable career paths based on skills.",
    },
    {
      question: "How does NaukriSathi analyze my resume?",
      answer:
        "It uses Natural Language Processing (NLP) techniques to extract skills, experience, and keywords from the resume.",
    },
    {
      question: "Is this platform only for students?",
      answer:
        "The platform is mainly designed for students and freshers, but it can also help early professionals.",
    },
    {
      question: "Is my resume data safe?",
      answer:
        "Yes, resume data is processed securely and is not shared with any third party.",
    },
    {
      question: "Is this a real AI-based system?",
      answer:
        "Yes, the system is designed to integrate machine learning models for skill extraction and career recommendation.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero-wrapper">
        <div className="container">
          <div className="hero-layout">
            {/* LEFT CONTENT */}
            <div className="hero-text">
              <h1>
                AI-Powered Career Sathi
                <br />
                for Students & Job Seekers like you!
              </h1>

              <p>
                Upload your resume and let NaukriSathi analyze your skills,
                strengths, and experience to recommend the most suitable career
                paths for you.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-btn"
                  onClick={() => navigate("/upload")}
                >
                  Analyze My Resume
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => navigate("/register")}
                >
                  Get Started
                </button>
              </div>

              <div className="hero-stats">
                <div className="stat">
                  <h3>NLP</h3>
                  <span>Skill Extraction</span>
                </div>
                <div className="stat">
                  <h3>ML</h3>
                  <span>Career Matching</span>
                </div>
                <div className="stat">
                  <h3>AI</h3>
                  <span>Decision Support</span>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="hero-image">
              <img src={heroImage} alt="AI Career Guidance Illustration" />
            </div>
          </div>
        </div>
      </div>

      {/* FAQ SECTION AT BOTTOM */}
      <div className="page">
        <div className="container">
          <div className="faq-section">
            <h2>Frequently Asked Questions</h2>

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="faq-item"
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question">
                  <span>{faq.question}</span>
                  <span>{activeIndex === index ? "−" : "+"}</span>
                </div>

                {activeIndex === index && (
                  <div className="faq-answer">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
