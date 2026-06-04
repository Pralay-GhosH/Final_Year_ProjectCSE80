import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {

  const [scrolled, setScrolled] =
    useState(false);

  /* =========================
     SCROLL EFFECT
  ========================= */

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(
        window.scrollY > 10
      );

    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  return (

    <nav
      className={`navbar ${
        scrolled
          ? "scrolled"
          : ""
      }`}
    >

      <div className="container navbar-layout">

        {/* =========================
            LEFT — LOGO
        ========================= */}

        <div className="nav-brand">

          <h2>
            NaukriSathi
          </h2>

        </div>

        {/* =========================
            CENTER — NAVIGATION
        ========================= */}

        <div className="nav-center">

          {/* RESUME DROPDOWN */}

          <div className="dropdown">

            <button className="dropbtn">

              Resume ▾

            </button>

            <div className="dropdown-content">

              <Link to="/resume-builder">

                AI Resume Builder

              </Link>

              <Link to="/upload">

                AI Resume Analyzer

              </Link>

              <Link to="/resume-templates">

                Resume Templates

              </Link>

            </div>

          </div>

          {/* DASHBOARD */}

          <Link to="/dashboard">

            Dashboard

          </Link>

          {/* HOME */}

          <Link to="/">

            Home

          </Link>

          {/* ABOUT */}

          <Link to="/about">

            About Us

          </Link>

          {/* PRICING */}

          <Link to="/pricing">

            Pricing

          </Link>

        </div>

        {/* =========================
            RIGHT — AUTH
        ========================= */}

        <div className="nav-right">

          <Link
            to="/login"
            className="login-link"
          >

            Login

          </Link>

          <Link
            to="/register"
            className="signup-btn"
          >

            Sign Up

          </Link>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;