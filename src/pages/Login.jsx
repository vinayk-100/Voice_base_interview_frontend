
import { useState } from "react";

import { Link } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Bot,
  Sparkles
} from "lucide-react";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {

    e.preventDefault();

    console.log({
      email,
      password,
      rememberMe
    });

    // Backend login API will be connected here.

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
            Intelligent Knowledge Assistant
          </div>

          <h1>
            Your Knowledge.
            <br />
            Your Voice.
            <br />
            <span>One AI Platform.</span>
          </h1>

          <p>
            Access your knowledge base, ask questions naturally
            and get intelligent answers powered by AI.
          </p>

          <div className="auth-feature-list">

            <div>
              <Bot size={19} />
              Intelligent AI Assistant
            </div>

            <div>
              <Sparkles size={19} />
              Context-Aware Responses
            </div>

            <div>
              <Lock size={19} />
              Secure Knowledge Access
            </div>

          </div>

        </div>

        <div className="auth-brand-footer">
          © 2027 Voice RAG System
        </div>

      </div>


      {/* RIGHT LOGIN SECTION */}

      <div className="auth-form-section">

        <div className="auth-form-wrapper">

          <div className="auth-mobile-logo">
            <Bot size={26} />
            <span>Voice RAG</span>
          </div>

          <div className="auth-heading">

            <h2>Welcome Back!</h2>

            <p>
              Enter your credentials to access your account.
            </p>

          </div>


          <form onSubmit={handleLogin}>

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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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


            {/* REMEMBER ME */}

            <div className="auth-options">

              <label className="remember-option">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />

                Remember me

              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>


            {/* LOGIN BUTTON */}

            <button type="submit" className="auth-submit-btn">

              Login to Account

              <ArrowRight size={19} />

            </button>

          </form>


          {/* SIGNUP LINK */}

          <div className="auth-switch">

            Don't have an account?

            <Link to="/signup">
              Create Account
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

export default Login;
