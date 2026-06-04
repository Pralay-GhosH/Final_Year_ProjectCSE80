import { useState } from "react";

function Login() {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Login successful (demo)");
    }, 1500);
  };

  return (
    <div className="login-page">
      {/* Background shapes */}
      <div className="login-bg-layer layer1"></div>
      <div className="login-bg-layer layer2"></div>

      {/* Login Card */}
      <div className="login-card glass">
        <h1>Welcome Back</h1>
        <p>Login to continue your career journey</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input type="text" required />
            <label>Username</label>
          </div>

          <div className="input-group">
            <input type="password" required />
            <label>Password</label>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <span className="forgot">Forgot password?</span>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="divider">
          <span>OR</span>
        </div>

        {/* Google Login */}
        <button className="google-btn">
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google"
          />
          Login with Google
        </button>
      </div>
    </div>
  );
}

export default Login;
