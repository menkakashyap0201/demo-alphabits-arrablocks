"use client";

import "./withdraw.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import BottomNav from "../../components/BottomNav";

const getStatusInfo = (status) => {
  switch (Number(status)) {
    case 1:
      return { text: "Pending", className: "pending" };
    case 2:
      return { text: "Approved", className: "success" };
    case 3:
      return { text: "Cancel", className: "failed" };
    default:
      return { text: "Unknown", className: "pending" };
  }
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

// Axios instance with auth
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default function WithdrawPage() {
  const router = useRouter();

  const [walletAddress, setWalletAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [withdrawHistory, setWithdrawHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);

  const [cooldown, setCooldown] = useState({
    allowed: true,
    remaining_seconds: 0,
  });

  const [timer, setTimer] = useState(0);
  const [errors, setErrors] = useState({});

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

  // Format timer
  const formatTime = (seconds) => {
    const totalSeconds = Math.max(0, Math.floor(Number(seconds)));

    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");
    else loadUserData();
  }, [router]);

  // Auth + data load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");
    else loadUserData();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const loadUserData = async () => {
    try {
      setPageLoading(true);

      const userRes = await api.get("/user/details");
      if (userRes.data.success) {
        setBalance(Number(userRes.data.data.wallet_balance || 0));
      }

      const cooldownRes = await api.get("/withdraw/cooldown");
      setCooldown(cooldownRes.data);

      if (cooldownRes.data.remaining_seconds > 0) {
        setTimer(cooldownRes.data.remaining_seconds);
      }

      // ✅ WITHDRAW HISTORY
      const historyRes = await api.get("/withdraw/history");
      if (historyRes.data.success) {
        setWithdrawHistory(historyRes.data.data);
      }
    } catch (error) {
      console.error("Failed to load user data", error);
    } finally {
      setPageLoading(false);
      setHistoryLoading(false);
    }
  };

  const handleWithdraw = async () => {
    const newErrors = {};

    if (!walletAddress || walletAddress.length < 10) {
      newErrors.wallet = "Enter a valid wallet address";
    }

    if (!amount || amount < 10) {
      newErrors.amount = "Minimum withdrawal is 10 USDT";
    }

    if (amount > balance) {
      newErrors.amount = "Insufficient balance";
    }

    if (!cooldown.allowed) {
      alert("Please wait for cooldown to finish");
      return;
    }

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const res = await api.post("/withdraw/request", {
        amount: Number(amount),
        wallet_address: walletAddress,
      });

      if (res.data.success) {
        alert("Withdrawal request submitted");
        setAmount("");
        setWalletAddress("");
        loadUserData();
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="asset1-page-loading">
        <div className="asset1-loading-container">
          <div className="asset1-loading-spinner"></div>
          <p className="asset1-loading-text">Loading your withdrawl...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="withdraw-wrapper">
      <div className="withdraw-card">
        {/* Header */}
        <div className="withdraw-header">
          <button onClick={() => router.back()}>←</button>
          <h2>Withdraw</h2>
          {/* <button
            onClick={() => {
              localStorage.removeItem("token");
              router.push("/login");
            }}
          >
            <LogOut size={18} />
          </button> */}
        </div>

        {/* Wallet */}
        <div className="box">
          <span className="label">Wallet Address (BEP20)</span>
          <input
            className={`input ${errors.wallet ? "error" : ""}`}
            placeholder="0x..."
            value={walletAddress}
            onChange={(e) => setWalletAddress(e.target.value)}
          />
          {errors.wallet && <span className="error-text">{errors.wallet}</span>}
        </div>

        {/* Amount */}
        <div className="box">
          <div className="amount-header">
            <span className="label">Amount (USDT)</span>
            <span className="balance">Balance: {balance.toFixed(2)}</span>
          </div>

          <input
            type="number"
            min="10"
            className={`input ${errors.amount ? "error" : ""}`}
            placeholder="Minimum 10"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          {errors.amount && <span className="error-text">{errors.amount}</span>}

          {!cooldown.allowed && timer > 0 && (
            <div className="cooldown-timer">
              ⏰ Next withdrawal in {formatTime(timer)}
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          className={`submit-btn ${
            loading || !cooldown.allowed ? "disabled" : ""
          }`}
          disabled={loading || !cooldown.allowed}
          onClick={handleWithdraw}
        >
          {loading ? "Processing..." : "Submit"}
        </button>

        {/* Rules */}
        <div className="rules">
          <h4>Withdrawal Rules</h4>
          <ul>
            <li>Minimum withdrawal: 10 USDT</li>
            <li>Network: BSC (BEP20)</li>
            <li>Withdrawal fee: 10%</li>
            <li>Next withdrawal available in 24hours.</li>
            <li>Transactions are irreversible</li>
          </ul>
        </div>
        <div className="withdrawhistory">
          <h4>Withdrawal History</h4>

          {historyLoading ? (
            <p className="history-loading">Loading history...</p>
          ) : withdrawHistory.length === 0 ? (
            <p className="history-empty">No withdrawal records found</p>
          ) : (
            withdrawHistory.map((item) => (
              <div className="history-card" key={item.id}>
                <div className="history-row">
                  <span className="history-amount">{item.amount} USDT</span>
                  {(() => {
                    const statusInfo = getStatusInfo(item.status);
                    return (
                      <span
                        className={`history-status ${statusInfo.className}`}
                      >
                        {statusInfo.text}
                      </span>
                    );
                  })()}
                </div>

                <div className="history-row secondary">
                  <span className="history-wallet">
                    {item.wallet_address.slice(0, 6)}...
                    {item.wallet_address.slice(-4)}
                  </span>
                  <span className="history-date">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
