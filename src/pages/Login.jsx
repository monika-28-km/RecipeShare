import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup, login, forgotPassword } from "../services/api";

export default function Auth() {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    return strength;
  };

  const strengthLabels = ["Weak", "Fair", "Good", "Strong"];
  const strengthColors = ["#ff4d4d", "#ffb84d", "#3399ff", "#28a745"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // FORGOT PASSWORD
      if (isForgotPassword) {
        if (!/\S+@\S+\.\S+/.test(email)) {
          setError("Please enter a valid email address.");
          setLoading(false);
          return;
        }

        const response = await forgotPassword(email);
        setSuccess(response.message);
        setLoading(false);
        return;
      }

      // SIGNUP
      if (isSignup) {
        if (username.trim().length < 3) {
          setError("Username must be at least 3 characters.");
          setLoading(false);
          return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
          setError("Valid email address is required.");
          setLoading(false);
          return;
        }
        if (getPasswordStrength(password) < 3) {
          setError("Password is too weak. Use uppercase, numbers, and symbols.");
          setLoading(false);
          return;
        }
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          setLoading(false);
          return;
        }
        if (!acceptedTerms) {
          setError("You must accept Terms & Conditions.");
          setLoading(false);
          return;
        }

        const response = await signup(username, email, password);
        setSuccess(`🎉 ${response.message}`);
        
        // Store in localStorage for compatibility
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", response.user.username);
        window.dispatchEvent(new Event("authChange"));
        
        setTimeout(() => navigate("/home"), 1500);
      } 
      // LOGIN
      else {
        if (!/\S+@\S+\.\S+/.test(email)) {
          setError("Valid email is required.");
          setLoading(false);
          return;
        }
        if (!password) {
          setError("Password is required.");
          setLoading(false);
          return;
        }

        const response = await login(email, password);
        setSuccess(`✅ ${response.message}`);
        
        // Store in localStorage for compatibility
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", response.user.username);
        window.dispatchEvent(new Event("authChange"));
        
        setTimeout(() => navigate("/home"), 1500);
      }
    } catch (err) {
      setError(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setSuccess("✅ Continued with Google successfully!");
    setError("");

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", "Google User");
    window.dispatchEvent(new Event("authChange"));

    setTimeout(() => {
      navigate("/home");
    }, 1500);
  };

  const Label = ({ children, required }) => (
    <label style={{ fontSize: "0.85rem", fontWeight: "bold", marginTop: "8px" }}>
      {children} {required && <span style={{ color: "red" }}>*</span>}
    </label>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #FFEDD2 0%, #FFAB76 100%)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "#fffaf5",
          padding: "2rem 2.5rem",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: "500px",
          border: "1px solid #ffcfaa",
        }}
      >
        {!isForgotPassword ? (
          <>
            <h1
              style={{
                textAlign: "center",
                marginBottom: "1rem",
                color: "#FF6F3C",
                fontSize: "1.8rem",
              }}
            >
              {isSignup ? "🍳 Create Account" : "🍲 Welcome Back"}
            </h1>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {isSignup && (
                <div>
                  <Label required>Username</Label>
                  <input
                    type="text"
                    placeholder="Choose a username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    style={{ 
                      padding: "10px",
                      borderRadius: "12px",
                      border: "1px solid #ffc28b", 
                      width: "100%", 
                      outline: "none",
                      fontSize: "0.9rem"
                    }}
                  />
                </div>
              )}

              <div>
                <Label required>Email Address</Label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  style={{ 
                    padding: "10px",
                    borderRadius: "12px",
                    border: "1px solid #ffc28b", 
                    width: "100%", 
                    outline: "none",
                    fontSize: "0.9rem"
                  }}
                />
              </div>

              <div>
                <Label required>Password</Label>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    style={{ 
                      flex: 1, 
                      padding: "10px",
                      borderRadius: "12px",
                      border: "1px solid #ffc28b", 
                      outline: "none",
                      fontSize: "0.9rem"
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ 
                      marginLeft: "8px", 
                      padding: "6px 12px",
                      borderRadius: "12px",
                      border: "1px solid #ffc28b", 
                      cursor: "pointer",
                      fontSize: "0.85rem"
                    }}
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
                {password && isSignup && (
                  <p
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      color: strengthColors[getPasswordStrength(password) - 1] || "#ff4d4d",
                      marginTop: "4px",
                    }}
                  >
                    Strength: {strengthLabels[getPasswordStrength(password) - 1] || "Weak"}
                  </p>
                )}
              </div>

              {isSignup && (
                <div>
                  <Label required>Confirm Password</Label>
                  <input
                    type="password"
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={loading}
                    style={{ 
                      padding: "10px",
                      borderRadius: "12px",
                      border: "1px solid #ffc28b", 
                      width: "100%", 
                      outline: "none",
                      fontSize: "0.9rem"
                    }}
                  />
                </div>
              )}

              {isSignup && (
                <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
                  <input
                    type="checkbox"
                    id="terms"
                    checked={acceptedTerms}
                    onChange={() => setAcceptedTerms(!acceptedTerms)}
                    disabled={loading}
                    style={{ marginRight: "6px" }}
                  />
                  <label htmlFor="terms" style={{ fontSize: "0.85rem" }}>
                    I accept Terms & Conditions
                  </label>
                </div>
              )}

              {error && <p style={{ color: "#ff4d4d", fontWeight: "bold", marginTop: "4px", fontSize: "0.85rem" }}>{error}</p>}
              {success && <p style={{ color: "#28a745", fontWeight: "bold", marginTop: "4px", fontSize: "0.85rem" }}>{success}</p>}

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: "12px",
                  borderRadius: "14px",
                  border: "none",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  color: "white",
                  marginTop: "10px",
                  background: isSignup
                    ? "linear-gradient(90deg, #FF8C42, #FF6F3C)"
                    : "linear-gradient(90deg, #FF6F3C, #FF4D00)",
                  fontSize: "0.95rem",
                  opacity: loading ? 0.6 : 1
                }}
              >
                {loading ? "Please wait..." : (isSignup ? "Sign Up" : "Login")}
              </button>
            </form>

            <div style={{ display: "flex", alignItems: "center", margin: "15px 0" }}>
              <div style={{ flex: 1, height: "1px", backgroundColor: "#ffc28b" }}></div>
              <span style={{ padding: "0 12px", color: "#888", fontSize: "0.85rem" }}>OR</span>
              <div style={{ flex: 1, height: "1px", backgroundColor: "#ffc28b" }}></div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px",
                  borderRadius: "14px",
                  border: "1px solid #dadce0",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "500",
                  color: "#3c4043",
                  backgroundColor: "#fff",
                  marginTop: "8px",
                  transition: "box-shadow 0.2s",
                  boxShadow: "0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)",
                  fontSize: "0.9rem",
                  width: "100%",
                  opacity: loading ? 0.6 : 1
                }}
                onMouseOver={(e) => {
                  if (!loading) e.currentTarget.style.boxShadow = "0 1px 3px 0 rgba(60,64,67,0.3), 0 4px 8px 3px rgba(60,64,67,0.15)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = "0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 18 18" style={{marginRight: "8px"}}>
                  <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                  <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.04a4.8 4.8 0 0 1-7.18-2.53H1.83v2.1A7.98 7.98 0 0 0 8.98 17z"/>
                  <path fill="#FBBC05" d="M4.5 10.49a4.77 4.77 0 0 1 0-3.04V5.35H1.83a7.98 7.98 0 0 0 0 7.14l2.67-2z"/>
                  <path fill="#EA4335" d="M8.98 4.72c1.16 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.35L4.5 7.45a4.77 4.77 0 0 1 4.48-2.73z"/>
                </svg>
                Continue with Google
              </button>
            </div>

            {!isSignup && !isForgotPassword && (
              <p style={{ fontSize: "0.85rem", marginTop: "10px", textAlign: "center" }}>
                <button
                  onClick={() => setIsForgotPassword(true)}
                  disabled={loading}
                  style={{ background: "none", border: "none", color: "#FF6F3C", cursor: "pointer", textDecoration: "underline" }}
                >
                  Forgot password?
                </button>
              </p>
            )}

            <p style={{ marginTop: "1rem", textAlign: "center", fontWeight: "bold", fontSize: "0.9rem" }}>
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                onClick={() => {
                  setIsSignup(!isSignup);
                  setUsername("");
                  setEmail("");
                  setPassword("");
                  setConfirmPassword("");
                  setError("");
                  setSuccess("");
                  setAcceptedTerms(false);
                }}
                disabled={loading}
                style={{ background: "none", border: "none", color: "#FF6F3C", cursor: "pointer", textDecoration: "underline" }}
              >
                {isSignup ? "Login" : "Sign Up"}
              </button>
            </p>
          </>
        ) : (
          <>
            <h1
              style={{
                textAlign: "center",
                marginBottom: "1rem",
                color: "#FF6F3C",
                fontSize: "1.5rem",
              }}
            >
              🔒 Forgot Password
            </h1>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <label style={{ fontWeight: "bold", fontSize: "0.9rem" }}>Email Address *</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                style={{ 
                  padding: "10px",
                  borderRadius: "12px",
                  border: "1px solid #ffc28b", 
                  width: "100%", 
                  outline: "none",
                  fontSize: "0.9rem"
                }}
              />
              {error && <p style={{ color: "#ff4d4d", fontWeight: "bold", marginTop: "4px", fontSize: "0.85rem" }}>{error}</p>}
              {success && <p style={{ color: "#28a745", fontWeight: "bold", marginTop: "4px", fontSize: "0.85rem" }}>{success}</p>}
              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: "12px",
                  borderRadius: "14px",
                  border: "none",
                  cursor: loading ? "not-allowed" : "pointer",
                  fontWeight: "bold",
                  color: "white",
                  marginTop: "10px",
                  background: "linear-gradient(90deg, #FF8C42, #FF6F3C)",
                  fontSize: "0.95rem",
                  opacity: loading ? 0.6 : 1
                }}
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
              <p style={{ marginTop: "0.8rem", textAlign: "center", fontSize: "0.85rem" }}>
                <button
                  onClick={() => {
                    setIsForgotPassword(false);
                    setEmail("");
                    setError("");
                    setSuccess("");
                  }}
                  disabled={loading}
                  style={{ background: "none", border: "none", color: "#FF6F3C", cursor: "pointer", textDecoration: "underline" }}
                >
                  ← Back to Login
                </button>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}