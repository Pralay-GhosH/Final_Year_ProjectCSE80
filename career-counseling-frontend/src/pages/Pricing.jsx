import "./Pricing.css";
import { useNavigate } from "react-router-dom";

function Pricing() {
  const navigate = useNavigate();
  return (

    <div className="pricing-page">

      {/* HERO SECTION */}

      <div className="pricing-hero">

        <h1>
          Simple & Transparent Pricing
        </h1>

        <p>
          Start using NaukriSathi for free and
          unlock advanced AI-powered career tools
          in upcoming premium plans.
        </p>

      </div>

      {/* PRICING CARDS */}

      <div className="pricing-container">

        {/* FREE PLAN */}

        <div className="pricing-card active-plan">

          <div className="popular-badge">
            Most Popular
          </div>

          <h2>Free Plan</h2>

          <div className="price">
            ₹0
          </div>

          <p className="plan-desc">
            Perfect for students & freshers
          </p>

          <ul>

            <li>✔ Resume Upload</li>

            <li>✔ NLP Skill Extraction</li>

            <li>✔ AI Career Suggestions</li>

            <li>✔ Resume Dashboard</li>

            <li>✔ ATS Compatibility Analysis</li>

          </ul>

           <button
             className="pricing-btn"
             onClick={() => navigate("/login")}
           >
             Current Plan
           </button>

        </div>

        {/* PRO PLAN */}

        <div className="pricing-card blur-card">

          <div className="coming-overlay">
            Coming Soon
          </div>

          <h2>Pro Plan</h2>

          <div className="price">
            ₹199/mo
          </div>

          <p className="plan-desc">
            Advanced AI insights & comparisons
          </p>

          <ul>

            <li>✔ Everything in Free</li>

            <li>✔ Career Confidence Score</li>

            <li>✔ Multiple Role Comparison</li>

            <li>✔ Resume Improvement Tips</li>

            <li>✔ AI Resume Suggestions</li>

          </ul>

          <button className="disabled-btn">
            Coming Soon
          </button>

        </div>

        {/* PREMIUM PLAN */}

        <div className="pricing-card blur-card">

          <div className="coming-overlay">
            Coming Soon
          </div>

          <h2>Premium Plan</h2>

          <div className="price">
            ₹499/mo
          </div>

          <p className="plan-desc">
            Personalized AI career roadmap
          </p>

          <ul>

            <li>✔ Everything in Pro</li>

            <li>✔ AI Career Mapping</li>

            <li>✔ Job Readiness Score</li>

            <li>✔ Priority AI Recommendations</li>

            <li>✔ Smart Career Roadmap</li>

          </ul>

          <button className="disabled-btn">
            Coming Soon
          </button>

        </div>

      </div>

    </div>
  );
}

export default Pricing;