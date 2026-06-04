"use client";

import "./mine.css";
import BottomNav from "../../components/BottomNav";
import { RiSpeedUpLine } from "react-icons/ri";
import { LuTimer } from "react-icons/lu";
import Link from "next/link";
import { FiHelpCircle, FiUser, FiZap, FiPlay } from "react-icons/fi";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MinePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dailyIncome, setDailyIncome] = useState(0);
  const [totalDeposit, setTotalDeposit] = useState(0);
  const [packageName, setPackageName] = useState("No Package");
  const [depositHistory, setDepositHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [showMiningPopup, setShowMiningPopup] = useState(false);
  const [miningAmount, setMiningAmount] = useState("");
  const [miningLoading, setMiningLoading] = useState(false);
  const [withdrawAllowed, setWithdrawAllowed] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  //  AUTHENTICATION CHECK - SINGLE SOURCE OF TRUTH
useEffect(() => {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = '/login';
    return;
  }
  
  

    const fetchUser = async () => {
      try {
  setPageLoading(true);
  setError(null);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/user/details`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!res.ok) {
          if (res.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            alert("Session expired. Please login again.");
            router.push("/login");
          } else {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          return;
        }

        const json = await res.json();
        if (json.success) {
          setUser(json.data);
          localStorage.setItem("user", JSON.stringify(json.data));
        } else {
          setError(json.message || "Failed to fetch user data");
        }
      } catch (e) {
        setError(e.message || "Something went wrong");
      } finally {
        setPageLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  // Load user from localStorage if already available
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && !user) {
      setUser(JSON.parse(storedUser));
    }
  }, [user]);

  // Fetch deposits and daily income
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchDeposits = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/user/deposits`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch deposits");

        const json = await res.json();
        if (json.success) {
          setDailyIncome(json.daily_income);
          setTotalDeposit(json.total_deposit);
          setPackageName(json.package?.name || "No Package");
        }
      } catch (e) {
        console.error("Error fetching deposits:", e);
      }
    };

    fetchDeposits();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchDepositHistory = async () => {
      try {
        setHistoryLoading(true);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/user/deposit-history`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const json = await res.json();

        if (json.success) {
          setDepositHistory(json.data);
        } else {
          setDepositHistory([]);
        }
      } catch (err) {
        console.error("Deposit history error:", err);
        setDepositHistory([]);
      } finally {
        setHistoryLoading(false);
      }
    };

    fetchDepositHistory();
  }, []);

  const handleStartMining = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    if (!miningAmount || Number(miningAmount) < 1) {
      alert("Minimum amount is $1");
      return;
    }

    try {
      setMiningLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/deposit`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: Number(miningAmount),
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        alert(json.message || "Deposit failed");
        return;
      }

      alert("Mining started successfully 🚀");

      setShowMiningPopup(false);

      // 🔥 AUTO PAGE REFRESH
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setMiningLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchWithdrawCooldown = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/withdraw/cooldown`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const json = await res.json();

        if (res.ok) {
          setWithdrawAllowed(json.allowed);
          setRemainingSeconds(json.remaining_seconds || 0);
        }
      } catch (err) {
        console.error("Withdraw cooldown error:", err);
      }
    };

    fetchWithdrawCooldown();
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  };

 
  if (pageLoading) {
    return (
      <div className="asset1-page-loading">
        <div className="asset1-loading-container">
          <div className="asset1-loading-spinner"></div>
          <p className="asset1-loading-text">Loading your mine...</p>
        </div>
      </div>
    );
  }

return (
  <div className="page-mine1">
    <div className="container-mine1">
    <header className="header-mine1">
      <div>
        <h2>Hi, {user?.name || "User"}</h2>
        <p className="userId-mine1">
          {user?.username || user?.ref_id || "ID"}
        </p>
        {error && <p className="error-message-mine1">{error}</p>}
      </div>

      <div className="headerIcons-mine1">
        <Link href="/help" className="avatar-mine1">
          <FiHelpCircle className="fiuser" />
        </Link>
        <Link href="/profile" className="avatar-mine1">
          <FiUser className="fiuser"/>
        </Link>
      </div>
    </header>

    <div className="card-mine1">
      <p className="label-mine1">Your Balance</p>
      <h1 className="balance-mine1">
        {totalDeposit.toFixed(2)} <span>$</span>
      </h1>

      <div className="rates-mine1">
        <div>
          <p>Package Name</p>
          <span>{packageName}</span>
        </div>
        <div>
          <p>Daily Rate</p>
          <span>${dailyIncome.toFixed(2)}</span>
        </div>
      </div>

      <button
        className="startBtn-mine1"
        onClick={() => {
          setMiningAmount("");
          setShowMiningPopup(true);
        }}
      >
        <FiPlay /> START MINING
      </button>
    </div>

    <div className="card-mine1">
      <div className="boostTitle-mine1">
        <FiZap className="fizap-mine1" />
        <span>CLOUD MINING BOOST</span>
      </div>

      <div className="boostGrid-mine1">
        <div className="boostCard-mine1">
          <RiSpeedUpLine className="rispeedupline-mine1" />
          <h4 className="speedboost-mine1">
            {withdrawAllowed ? "Withdraw Available" : "Withdraw Locked"}
          </h4>
          <p>
            {withdrawAllowed
              ? "You can withdraw now"
              : `Next withdraw in ${formatTime(remainingSeconds)}`}
          </p>
        </div>

        <div className="boostCard-mine1">
          <LuTimer className="lutimer-mine1" />
          <h4 className="timeboost-mine1">Withdrawal Rule</h4>
          <p>Only 1 withdrawal allowed every 24 hours</p>
        </div>
      </div>
    </div>

    <div className="card-mine1 depositHistoryCard-mine1">
      <h3 className="historyTitle-mine1">Deposit History</h3>

      {historyLoading ? (
        <p className="historyLoading-mine1">Loading...</p>
      ) : depositHistory.length === 0 ? (
        <p className="historyEmpty-mine1">No deposits found</p>
      ) : (
        <div className="historyList-mine1">
          {depositHistory.map((item, index) => (
            <div className="historyItem-mine1" key={index}>
              <div className="historyCol-mine1 amountCol-mine1">
                ${Number(item.amount).toFixed(2)}
              </div>
              <div className="historyCol-mine1 dateCol-mine1">
                {new Date(item.created_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

    {showMiningPopup && (
      <div className="popup-overlay-mine1">
        <div className="deposit-popup-mine1">
          <div className="popup-header-mine1">
            <h3>Start Mining</h3>
            <button onClick={() => setShowMiningPopup(false)}>✕</button>
          </div>

          <div className="popup-content-mine1">
            <div className="popup-balance-mine1">
              <p>Funds Available</p>
              <span>${user?.total_income || "0.00"}</span>
            </div>

            <label>Enter Amount ($)</label>
            <input
              type="number"
              min="1"
              value={miningAmount}
              onChange={(e) => setMiningAmount(e.target.value)}
              placeholder="Enter amount"
              className="enteramount-mine1"
            />

            <button
              className="startBtn-mine1"
              style={{ marginTop: "20px", width: "100%" }}
              onClick={handleStartMining}
              disabled={miningLoading}
            >
              {miningLoading ? "Processing..." : "Confirm & Start"}
            </button>
          </div>
        </div>
      </div>
    )}
    </div>

    <BottomNav />
  </div>
);
}
