"use client";

import { useEffect, useState } from "react";
import {
  Share2,
  Copy,
  Wallet,
  Users,
  ChevronRight,
  Star,
  Trophy,
  Zap,
} from "lucide-react";
import "../referral/referral.css";
import BottomNav from "../../components/BottomNav";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  const [copied, setCopied] = useState(false);
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [referralCode, setReferralCode] = useState("");
  const [userStats, setUserStats] = useState({
    totalTeam: 0,
    totalEarnings: 0,
  });
  const [token, setToken] = useState(null);

  const [levelUsers, setLevelUsers] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(null);
  
    const fetchLevelUsers = async (levelNo) => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          `https://alpha.demoarrayblocks.site/public/api/level-wise-users-details`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          },
        );

        const json = await res.json();

        if (json.success) {
          const levelData = json.data.find((item) => item.level_no === levelNo);

          setLevelUsers(levelData?.users || []);
          setSelectedLevel(levelNo);
          setShowPopup(true);
        }
      } catch (error) {
        console.error("Level users fetch error:", error);
      }
    };
  // AUTHENTICATION CHECK - SINGLE SOURCE OF TRUTH
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      window.location.href = "/login";
      return;
    }
    setToken(storedToken);
  }, []);
  const API = process.env.NEXT_PUBLIC_API_URL;

  /* 🔹 COPY CODE */
  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* 🔹 AUTH + FETCH USER DETAILS + TEAM DATA */
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    };

    /* 🔹 USER DETAILS (Referral Code) */
    const fetchUserDetails = async () => {
      try {
        const res = await fetch(`${API}/user/details`, { headers });

        if (res.status === 401) {
          localStorage.removeItem("token");
          router.push("/login");
          return;
        }

        const json = await res.json();
        if (json.success && json.data?.referal_code) {
          setReferralCode(json.data.referal_code);
        }
      } catch (err) {
        console.error("User details error:", err);
      }
    };

  

    /* 🔹 TEAM DATA */
    const fetchTeamData = async () => {
      try {
        const res = await fetch(`${API}/level-wise-team-income`, { headers });

        if (res.status === 401) {
          localStorage.removeItem("token");
          router.push("/login");
          return;
        }

        const json = await res.json();
        if (json.success) {
          setTeamData(json.data || []);
          // Calculate totals
          const totalUsers = json.data.reduce(
            (sum, item) => sum + (item.users || 0),
            0,
          );
          const totalIncome = json.data.reduce(
            (sum, item) => sum + (parseFloat(item.generation_income) || 0),
            0,
          );
          setUserStats({
            totalTeam: totalUsers,
            totalEarnings: totalIncome,
          });
        }
      } catch (err) {
        console.error("Team API error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
    fetchTeamData();
  }, [API, router]);

  const handleShare = async () => {
    if (!referralCode) return;

    // Create the registration URL with sponsor parameter
    const registrationUrl = `${window.location.origin}/register?sponsor=${referralCode}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Join ArrayBlocks with my referral code!",
          text: `Use my referral code ${referralCode} to join ArrayBlocks and start earning together!`,
          url: registrationUrl, // Share the full URL with sponsor parameter
        });
      } else {
        // Fallback: Copy the full registration link to clipboard
        await navigator.clipboard.writeText(
          `Join ArrayBlocks with my referral code!\n\n${registrationUrl}\n\nUse code: ${referralCode}`,
        );
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  return (
    <div className="refferal1-page">
      <div className="refferal1-container">
        {/* Header Stats */}
        <div className="refferal1-header-stats">
          <div className="refferal1-stat-card">
            <div className="refferal1-stat-icon refferal1-icon-blue">
              <Users size={18} />
            </div>
            <div className="refferal1-stat-content">
              <h4>Team Size</h4>
              <p>{userStats.totalTeam} Members</p>
            </div>
          </div>
          <div className="refferal1-stat-card">
            <div className="refferal1-stat-icon refferal1-icon-green">
              <Wallet size={18} />
            </div>
            <div className="refferal1-stat-content">
              <h4>Total Earned</h4>
              <p>${userStats.totalEarnings.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Main Referral Card */}
        <div className="refferal1-card">
          <div className="refferal1-card-header">
            <div className="refferal1-header-content">
              <h2>Your Referral Network</h2>
              <p>Invite friends & earn rewards together</p>
            </div>
            <div className="refferal1-icon-circle-sm">
              <Share2 size={18} />
            </div>
          </div>

          {/* Team Reward Card */}
          <div className="refferal1-team-reward-card">
            <div className="refferal1-reward-icon">
              <Trophy size={24} />
            </div>
            <div className="refferal1-reward-content">
              <h3>Team Rewards</h3>
              <p>Earn from every level of your network</p>
            </div>
          </div>

          {/* Referral Code Section */}
          <div className="refferal1-code-section">
            <div className="refferal1-code-label">
              Your Unique Referral Code
            </div>
            <div className="refferal1-code-display">
              {referralCode ? (
                <span className="refferal1-code-text">{referralCode}</span>
              ) : (
                <span className="refferal1-code-placeholder">— — — — —</span>
              )}
            </div>
            <div className="refferal1-btn-row">
              <button
                className="refferal1-btn refferal1-btn-dark"
                onClick={handleCopy}
                disabled={!referralCode}
              >
                <Copy size={16} /> {copied ? "Copied!" : "Copy Code"}
              </button>
              <button
                className="refferal1-btn refferal1-btn-green"
                onClick={handleShare}
              >
                <Share2 size={16} /> Share
              </button>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="refferal1-benefits">
            <h4>
              <Zap size={16} /> Why Refer Friends?
            </h4>
            <div className="refferal1-benefits-grid">
              <div className="refferal1-benefit-item">
                <div className="refferal1-benefit-icon refferal1-icon-teal">
                  <Star size={14} />
                </div>
                <p>Earn extra rewards for every friend who joins</p>
              </div>
              <div className="refferal1-benefit-item">
                <div className="refferal1-benefit-icon refferal1-icon-teal">
                  <Users size={14} />
                </div>
                <p>Build a strong mining network together</p>
              </div>
              <div className="refferal1-benefit-item">
                <div className="refferal1-benefit-icon refferal1-icon-teal">
                  <TrendingUp size={14} />
                </div>
                <p>Unlock higher rewards with larger teams</p>
              </div>
            </div>
          </div>
        </div>

        {/* My Team Section */}
        <div className="refferal1-team-section">
          <div className="refferal1-team-header">
            <h3>My Team Levels</h3>
            <span className="refferal1-team-count">
              {teamData.length} Levels
            </span>
          </div>

          <div className="refferal1-team-box">
            {loading ? (
              <div className="refferal1-loading">
                <div className="refferal1-loading-spinner"></div>
                <p>Loading team data...</p>
              </div>
            ) : teamData.length === 0 ? (
              <div className="refferal1-empty">
                <Users size={32} />
                <p>No team members yet</p>
                <small>Start inviting friends to build your team!</small>
              </div>
            ) : (
              teamData.map((item, index) => (
                <div
                  className="refferal1-team-level"
                  key={index}
                  onClick={() => fetchLevelUsers(item.level_no)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="refferal1-level-info">
                    <div className="refferal1-level-badge">
                      Level {item.level_no}
                    </div>
                    <div className="refferal1-level-meta">
                      <span className="refferal1-level-users">
                        <Users size={12} /> {item.users} Users
                      </span>
                    </div>
                  </div>
                  <div className="refferal1-level-earnings">
                    <span className="refferal1-earnings-amount">
                      ${parseFloat(item.generation_income || 0).toFixed(2)}
                    </span>
                    <small>Earnings</small>
                  </div>


                </div>
              ))
            )}
          </div>
        </div>
      </div>
       
                  {showPopup && (
  <div className="level-popup-overlay">
    <div className="level-popup-box">
      <div className="level-popup-header">
        <h3>Level {selectedLevel} Users</h3>
      </div>

      {levelUsers.length === 0 ? (
        <p className="no-user">No Users Found</p>
      ) : (
        levelUsers.map((user) => (
          <div key={user.id} className="level-user-card">
            <div className="user-name"> Name: {user.name}</div>
            <div className="user-username">Username:  {user.username}</div>
            <div className="user-invest">
               Total Investment: ${user.total_investment}
            </div>
          </div>
        ))
      )}

      <button
        className="level-close-btn"
        onClick={() => setShowPopup(false)}
      >
        Close
      </button>
    </div>
  </div>
)}
      <BottomNav />
    </div>
  );
}

const TrendingUp = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

