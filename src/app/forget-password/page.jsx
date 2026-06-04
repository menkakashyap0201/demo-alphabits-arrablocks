"use client";

import { useState } from "react";
import "../forget-password/forget-password.css"; 
import { FaEnvelope, FaSpinner } from "react-icons/fa";
import { useRouter } from "next/navigation";
import {ArrowLeft} from "lucide-react";
import Link from "next/link";

export default function ForgetPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email or username");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong. Try again!");
        return;
      }

      alert(data.message || "Password reset link sent to your email!");
      router.push("/login"); // redirect back to login page
    } catch (err) {
      console.error(err);
      alert("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
   
    <div className="login-container">
          <div className="login-box">
             <Link href="/login" className="icon-btn">
          <ArrowLeft size={18} />
        </Link>
     
        <div className="logo-circle">
          <img src="/alphabits/images/logo.png" alt="Logo" width={60} height={60} />
        </div>
        <h2>Forgot Password?</h2>
        <p className="sub-text">Enter your email to receive a password reset link</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <FaEnvelope className="icon left" />
            <input
              type="email"
              placeholder="Email or Username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                <FaSpinner className="spin" /> Sending...
              </span>
            ) : (
              "Send Reset Link"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
