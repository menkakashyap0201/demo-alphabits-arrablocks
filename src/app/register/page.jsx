"use client";

import { Suspense, useState, useEffect } from "react";
import "./register.css";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiRefreshCw,
  FiPhone,
} from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TiTickOutline } from "react-icons/ti";

// Separate component that uses useSearchParams
function RegisterFormWithSponsor() {
  const router = useRouter();
  // const searchParams = useSearchParams();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [sponsorId, setSponsorId] = useState("ARRAY123");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [userCaptcha, setUserCaptcha] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copiedUsername, setCopiedUsername] = useState(false);
  const [copiedPassword, setCopiedPassword] = useState(false);

  // Auto-fill sponsor ID from URL parameter
  // useEffect(() => {
  //   const sponsor = searchParams.get('sponsor');
  //   if (sponsor) {
  //     setSponsorId(sponsor);
  //   }
  // }, [searchParams]);

  function generateCaptcha() {
    return Math.floor(1000 + Math.random() * 9000);
  }

  const handleRefreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setUserCaptcha("");
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);

    if (type === "username") {
      setCopiedUsername(true);
      setTimeout(() => setCopiedUsername(false), 2000);
    }

    if (type === "password") {
      setCopiedPassword(true);
      setTimeout(() => setCopiedPassword(false), 2000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (parseInt(userCaptcha) !== captcha) {
      alert("Captcha does not match");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!sponsorId) {
      alert("Please enter Sponsor ID");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          password,
          password_confirmation: confirmPassword,
          referal_by: sponsorId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      console.log("REGISTER SUCCESS:", data);

      setUsername(data.user.username);
      setSuccess(true);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("reg_username", data.user.username);
      localStorage.setItem("reg_password", password);
    } catch (error) {
      console.error(error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => {
    router.push("/login");
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-card">
        <div className="signup-header">
          <Link href="/" className="back">
            ←
          </Link>
          <h4>Create Account</h4>
        </div>

        <h1>Start Your Mining Journey</h1>
        <p className="subtitle">Create an account to start mining USDT</p>

        {!success ? (
          <form className="signup-form" onSubmit={handleSubmit}>
            {/* NAME */}
            <div className="input-box">
              <FiUser />
              <input
                type="text"
                placeholder="Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* PHONE */}
            <div className="input-box">
              <FiPhone />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {/* EMAIL */}
            <div className="input-box">
              <FiMail />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="input-box">
              <FiLock />
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="Password (min 6 chars)"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <FiEye onClick={() => setPasswordVisible(!passwordVisible)} />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="input-box">
              <FiLock />
              <input
                type={confirmVisible ? "text" : "password"}
                placeholder="Confirm Password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <FiEye onClick={() => setConfirmVisible(!confirmVisible)} />
            </div>

            {/* SPONSOR ID - Auto-filled from URL */}
            <div className="input-box">
              <FiUser />
              <input
                type="text"
                placeholder="Sponsor ID (Username)"
                required
                value={sponsorId}
                onChange={(e) => setSponsorId(e.target.value)}
              />
            </div>

            {/* CAPTCHA */}
            <label className="captcha-label">Captcha</label>
            <div className="input-box">
              <input
                type="text"
                placeholder="Type captcha"
                value={userCaptcha}
                onChange={(e) => setUserCaptcha(e.target.value)}
                required
              />
            </div>

            <div className="captcha-box">
              <span>
                Captcha <b>{captcha}</b>
              </span>
              <span className="refresh" onClick={handleRefreshCaptcha}>
                <FiRefreshCw />
              </span>
            </div>

            {/* TERMS */}
            <label className="checkbox">
              <input type="checkbox" required /> I agree to the
              <a href="#"> Terms</a> & <a href="#">Privacy Policy</a>
            </label>

            {/* SUBMIT */}
            <button type="submit" className="create-btn" disabled={loading}>
              {loading ? (
                "Creating..."
              ) : (
                <>
                  <FaPlus /> CREATE ACCOUNT
                </>
              )}
            </button>

            <p className="login-text">
              Already have an account? <Link href="/login">Login</Link>
            </p>
          </form>
        ) : (
          <div className="signup-success">
            <div className="tickoutline">
              <TiTickOutline color="#22b3a6" size={50} />
            </div>
            <h2>Account Created Successfully!</h2>
            <p>
              Welcome, <b>{name}</b>!
            </p>

            <div className="credentials-box">
              <p>
                <b>Username:</b> {username}
                <button
                  className={`copy-btn ${copiedUsername ? "copied" : ""}`}
                  onClick={() => copyToClipboard(username, "username")}
                >
                  {copiedUsername ? "Copied" : "Copy"}
                </button>
              </p>

              <p>
                <b>Password:</b> {password}
                <button
                  className={`copy-btn ${copiedPassword ? "copied" : ""}`}
                  onClick={() => copyToClipboard(password, "password")}
                >
                  {copiedPassword ? "Copied" : "Copy"}
                </button>
              </p>
            </div>

            <button className="login-btn" onClick={goToLogin}>
              Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Loading component
function LoadingFallback() {
  return (
    <div className="signup-wrapper">
      <div className="signup-card">
        <div className="signup-header">
          <Link href="/" className="back">←</Link>
          <h4>Create Account</h4>
        </div>
        <div style={{ textAlign: "center", padding: "40px" }}>
          <div className="loading-spinner"></div>
          <p>Loading registration form...</p>
        </div>
      </div>
    </div>
  );
}

// Main page component
export default function SignupPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <RegisterFormWithSponsor />
    </Suspense>
  );
}