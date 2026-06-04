"use client";

import {
  HelpCircle,
  Wallet,
  Users,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { IoMdArrowRoundBack } from "react-icons/io";
import "../profile/profile.css";
import BottomNav from "../../components/BottomNav";
import Link from "next/link";
import { TbMoodSmileBeam } from "react-icons/tb";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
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

  /* ================= FETCH USER DATA ================= */
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = document.cookie
          .split('; ')
          .find(row => row.startsWith('token='))
          ?.split('=')[1];

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/details`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserData(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  /* ================= LOGOUT FUNCTION ================= */
  const handleLogout = async () => {
  try {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Logout API error:", error);
  } finally {
    // ✅ CLEAR localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // ✅ CLEAR cookie PROPERLY
    document.cookie =
      "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; SameSite=Lax";

    // ✅ HARD redirect (important)
    window.location.href = "/login";

  }
};


  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-container">
          <div className="profile-loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Top Bar */}
        <div className="profile-top-bar">
          <Link href="/mine" className="profile-back-btn">
            <IoMdArrowRoundBack color="black" size={25} className="profile-back-icon" />
          </Link>
          <Link href="/help" className="profile-icon-btn">
            <HelpCircle size={18} />
          </Link>
        </div>

        {/* Avatar Section */}
        <motion.div 
          className="profile-avatar-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="profile-avatar">
            <TbMoodSmileBeam />
          </div>

          {/* User Info Card */}
          <div className="profile-user-card">
            <div className="profile-user-header">
              
              <div className={`profile-status-badge ${userData?.status === "1" ? "profile-status-active" : "profile-status-inactive"}`}>
                {userData?.status === "1" ? (
                  <>
                    <span className="profile-status-dot"></span>
                    Active
                  </>
                ) : (
                  <>
                    <span className="profile-status-dot profile-status-dot-inactive"></span>
                    Inactive
                  </>
                )}
              </div>
            </div>
            
            <div className="profile-details-grid">
              <div className="profile-detail-item">
                <span className="profile-detail-label">Name</span>
                <span className="profile-detail-value">{userData?.name || "N/A"}</span>
              </div>
              
              <div className="profile-detail-item">
                <span className="profile-detail-label">Referral ID</span>
                <span className="profile-detail-value ">{userData?.referal_code || "N/A"}</span>
              </div>

              <div className="profile-detail-item profile-detail-item-email">
                <span className="profile-detail-label">Email</span>
                <span className="profile-detail-value profile-email-value">{userData?.email || "N/A"}</span>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Menu */}
        <motion.div 
          className="profile-menu-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          

          <Link href="/referral" className="profile-menu-link">
            <ProfileMenuItem
              icon={<Users size={18} />}
              title="Refer friends!"
              desc="Invite your friend and get rewards!"
            />
          </Link>

          <Link href="/change-password" className="profile-menu-link">
            <ProfileMenuItem
              icon={<ShieldCheck size={18} />}
              title="Security"
              desc="Manage 2FA, passwords, and protection settings"
            />
          </Link>

          <Link href="/terms" className="profile-menu-link">
            <ProfileMenuItem
              icon={<FileText size={18} />}
              title="Terms & Conditions"
              desc="Read our usage policy and legal terms"
            />
          </Link>

          <p className="profile-version">v1.0.4</p>
        </motion.div>

        {/* Logout Button */}
        <motion.div 
          className="profile-logout-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <button className="profile-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}

/* Menu Item Component */
function ProfileMenuItem({ icon, title, desc }) {
  return (
    <div className="profile-menu-item">
      <div className="profile-menu-icon">{icon}</div>
      <div className="profile-menu-text">
        <h5 className="profile-menu-title">{title}</h5>
        <p className="profile-menu-desc">{desc}</p>
      </div>
    </div>
  );
}