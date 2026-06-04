"use client";

import { useEffect, useState } from "react";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useRouter } from "next/navigation";
import "../change-password/change-password.css";
import BottomNav from "../../components/BottomNav";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

function ChangePassword() {
  const router = useRouter();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

    const [token, setToken] = useState(null);

  // AUTHENTICATION CHECK - SINGLE SOURCE OF TRUTH
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      window.location.href = "/login";
      return;
    }
    setToken(storedToken);
  }, []);
  

  const togglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (newPassword !== confirmPassword) {
    alert("New password and confirm password do not match!");
    return;
  }

  try {
    setLoading(true);

    //  SAME token key as useEffect
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Session expired. Please login again.");
      router.push("/login");
      return;
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/change-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          old_password: oldPassword,
          new_password: newPassword,
          new_password_confirmation: confirmPassword,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to change password");
      return;
    }

    alert(data.message);

    // OPTIONAL: logout after password change
    localStorage.removeItem("token");
    router.push("/login");

  } catch (error) {
    console.error("Change password error:", error);
    alert("Server error. Please try again.");
  } finally {
    setLoading(false);
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }
};


  return (
    <div className="page-changepassword">
      <div className="login-container-changepassword">
        <div className="login-box-changepassword">
          <Link href="/profile" className="icon-btn-changepassword">
            <ArrowLeft size={18} />
          </Link>

          <h2>Change Password</h2>
          <p className="subtitle-changepassword">
            Secure your ArrayBlocks account by updating your password.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="input-group-changepassword">
              <FaLock className="icon left" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Old Password"
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />
            </div>

            <div className="input-group-changepassword">
              <FaLock className="icon left" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="input-group-changepassword">
              <FaLock className="icon left" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm New Password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <span
                className="eye-icon-changepassword"
                onClick={togglePassword}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <button
              type="submit"
              className="login-btn-changepassword"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}

export default ChangePassword;
