
import { useState } from "react";

import { Link } from "react-router-dom";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Bot,
  Sparkles
} from "lucide-react";

function Signup() {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e) => {

    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log({
      fullName,
      email,
      password
    });

    // Backend signup API will be connected here.

  };

  return (

    <div className="auth-container">

      {/* LEFT BRANDING SECTION */}

      <div className="auth-brand-section">

        <div className="auth-brand">

          <div className="auth-logo">
            <Bot size={28} />
          </div>

          <span>Voice RAG</span>

        </div>

        <div className="auth-brand-content">

          <div className="auth-tagline">
            <Sparkles size={16} />
            Start Your AI Journey
          </div>

          <h1>
            Build Your
            <br />
            Knowledge.
            <br />
            <span>Unlock AI.</span>
          </h1>

          <p>
            Create your account and experience a smarter
            way to interact with your documents and knowledge.
          </p>

          <div className="auth-feature-list">

            <div>
              <Bot size={19} />
              Your Personal AI Assistant
            </div>

            <div>
              <Sparkles size={19} />
              Intelligent Document Search
            </div>

            <div>
              <Lock size={19} />
              Secure Account Access
            </div>

          </div>

        </div>

        <div className="auth-brand-footer">
          © 2027 Voice RAG System
        </div>

      </div>


      {/* RIGHT SIGNUP SECTION */}

      <div className="auth-form-section">

        <div className="auth-form-wrapper">

          <div className="auth-mobile-logo">
            <Bot size={26} />
            <span>Voice RAG</span>
          </div>

          <div className="auth-heading">

            <h2>Create Account</h2>

            <p>
              Enter your details to get started.
            </p>

          </div>


          <form onSubmit={handleSignup}>

            {/* FULL NAME */}

            <div className="auth-input-group">

              <label>Full Name</label>

              <div className="auth-input-wrapper">

                <User size={19} />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />

              </div>

            </div>


            {/* EMAIL */}

            <div className="auth-input-group">

              <label>Email Address</label>

              <div className="auth-input-wrapper">

                <Mail size={19} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="auth-input-group">

              <label>Password</label>

              <div className="auth-input-wrapper">

                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >

                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}

                </button>

              </div>

            </div>


            {/* CONFIRM PASSWORD */}

            <div className="auth-input-group">

              <label>Confirm Password</label>

              <div className="auth-input-wrapper">

                <Lock size={19} />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >

                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}

                </button>

              </div>

            </div>


            {/* SIGNUP BUTTON */}

            <button type="submit" className="auth-submit-btn">

              Create Account

              <ArrowRight size={19} />

            </button>

          </form>


          {/* LOGIN LINK */}

          <div className="auth-switch">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </div>


          <div className="auth-security-note">

            <Lock size={14} />

            Your information is protected and secure.

          </div>

        </div>

      </div>

    </div>

  );

}

export default Signup;
