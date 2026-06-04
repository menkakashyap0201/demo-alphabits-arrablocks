"use client";

import { useState, useEffect } from "react"; 
import "../login/login.css";
import Image from "next/image";
import { FaEnvelope, FaLock, FaSyncAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";

function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaValue, setCaptchaValue] = useState(null);

useEffect(() => {
  setCaptchaValue(generateCaptcha());
}, []);

  const [loading, setLoading] = useState(false);
  
  /* ================= AUTO REDIRECT IF LOGGED IN ================= */
  // useEffect(() => {
  //   const token =
  //     localStorage.getItem("token") ||
  //     document.cookie.includes("token=");

  //   if (token) {
  //     router.replace("/mine"); // 🔥 login page open hi nahi hoga
  //   }
  // }, [router]);
  /* ============================================================= */
  function togglePassword() {
    setShowPassword(!showPassword);
  }

  function generateCaptcha() {
    return Math.floor(1000 + Math.random() * 9000);
  }

  function refreshCaptcha() {
    setCaptchaValue(generateCaptcha());
    setCaptchaInput("");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (parseInt(captchaInput) !== captchaValue) {
      alert("Captcha is incorrect!");
      refreshCaptcha();
      return;
    }

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        refreshCaptcha();
        return;
      }

      // ✅ TOKEN COOKIE ME STORE (middleware ke liye) - FIXED
      const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 day
      document.cookie = `token=${data.token}; path=/; expires=${expires.toUTCString()}; SameSite=Lax`;

      // ✅ TOKEN localStorage ME BHI (API calls ke liye)
      localStorage.setItem("token", data.token);
      
      // ✅ USER DATA localStorage (UI ke liye)
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ Redirect
      router.push("/mine");
    } catch (error) {
      console.error(error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo-circle">
          <Image src="/alphabits/images/logo.png" alt="Logo" width={60} height={60} />
        </div>

        <h2>Welcome Back</h2>
        <p className="sub-text">Sign in to continue mining</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <FaEnvelope className="icon left" />
            <input
              type="text"
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaLock className="icon left" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span className="eye-icon" onClick={togglePassword}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="captcha-group">
            <input
              type="text"
              placeholder="Type the number below"
              required
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
            />
            <div className="captcha">
              <span>{captchaValue}</span>
              <FaSyncAlt className="refresh-icon" onClick={refreshCaptcha} />
            </div>
          </div>

          <div className="checkbox-group">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="/forget-password">Forget Password?</a>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "➔ LOG IN"}
          </button>
        </form>

        <p className="signup-text">
          Don&apos;t have an account? <Link href="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;