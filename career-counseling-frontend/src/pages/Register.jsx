import { useState } from "react";

function Register() {
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Registration successful (demo)");
    }, 1800);
  };

  return (
    <div className="register-page">
      {/* Background Layers */}
      <div className="register-bg-layer layer1"></div>
      <div className="register-bg-layer layer2"></div>

      {/* Register Card */}
      <div className="register-card glass">
        <h1>Create Account</h1>
        <p>Start your AI-powered career journey</p>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <input type="text" required />
            <label>Full Name</label>
          </div>

          <div className="input-group">
            <input type="email" required />
            <label>Email Address</label>
          </div>

          <div className="input-group">
            <input type="password" required />
            <label>Password</label>
          </div>

          <div className="input-group">
            <input type="password" required />
            <label>Confirm Password</label>
          </div>

          <div className="input-group">
            <input type="text" required />
            <label>Highest Education</label>
          </div>

          <div className="input-group">
            <input type="text" required />
            <label>Career Interest</label>
          </div>

          <div className="register-options">
            <label>
              <input type="checkbox" required /> I agree to the terms & privacy
            </label>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
