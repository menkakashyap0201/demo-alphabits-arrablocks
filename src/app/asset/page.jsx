"use client";
import {
  Wallet,
  CheckCircle,
  Users,
  X,
  Copy,
  AlertCircle,
  Crown,
  Briefcase,
} from "lucide-react";

import "../asset/asset.css";
import BottomNav from "../../components/BottomNav";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

import Link from "next/link";

const QRCodeCanvas = dynamic(
  () => import("qrcode.react").then((mod) => mod.QRCodeCanvas),
  { ssr: false }
);

const getStatusClass = (status) => {
  if (!status) return "status-unknown";

  switch (status.toLowerCase()) {
    case "approved":
    case "completed":
      return "status-approved";
    case "pending":
      return "status-pending";
    case "cancelled":
    case "canceled":
      return "status-cancelled";
    default:
      return "status-unknown";
  }
};


export default function AssetPage() {
  const router = useRouter();
  const [showDepositPopup, setShowDepositPopup] = useState(false);
  const [showQRPopup, setShowQRPopup] = useState(false);
  const [amount, setAmount] = useState("20");
  const [transactionHash, setTransactionHash] = useState("");
  const [walletAddress, setWalletAddress] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [step, setStep] = useState(1);
  const [user, setUser] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError, setPageError] = useState(null);
  const [fetchingAddress, setFetchingAddress] = useState(false);
  const [debugInfo, setDebugInfo] = useState("");
  const [dailyIncome, setDailyIncome] = useState(0);
  const [dailyIncome1, setDailyIncome1] = useState(0);
  const [incomeHistory, setIncomeHistory] = useState([]);
  const [incomeLoading, setIncomeLoading] = useState(true);
  const [viewAllTransactions, setViewAllTransactions] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const API = process.env.NEXT_PUBLIC_API_URL;

  const convertToGreek = (rank) => {
    if (!rank) return "N/A";

    const match = rank.match(/^([A-Za-z])(\d+)$/);
    if (!match) return rank;

    const letter = match[1].toUpperCase();
    const number = match[2];

    const greekMap = {
      Z: "α", // Z ko α me convert
    };

    return `${greekMap[letter] || letter}${number}`;
  };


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
        setPageError(null);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/user/details`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );

        if (!res.ok) {
          if (res.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            router.push("/login");
          } else {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          setPageLoading(false);
          return;
        }

        const json = await res.json();

        if (json.success) {
          setUser(json.data);
          localStorage.setItem("user", JSON.stringify(json.data));
        } else {
          setPageError(json.message || "Failed to fetch user data");
        }
      } catch (e) {
        console.error("Fetch error:", e);
        setPageError(e.message || "Something went wrong");
      } finally {
        setPageLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchIncomeHistory = async () => {
      try {
        setIncomeLoading(true);
        const res = await fetch(`${API}/user/income-history`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) throw new Error("Failed to fetch income history");

        const json = await res.json();

        if (json.success) {
          setIncomeHistory(json.data || []);
        } else {
          setIncomeHistory([]);
        }
      } catch (e) {
        console.error("Income history error:", e);
        setIncomeHistory([]);
      } finally {
        setIncomeLoading(false);
      }
    };

    fetchIncomeHistory();
  }, []);

  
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
        //  CORRECT MAPPING
        setDailyIncome1(Number(json.daily_income || 0));
      }
    } catch (e) {
      console.error("Error fetching deposits:", e);
      setDailyIncome1(0);
    }
  };

  fetchDeposits();
}, []);


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchDailyIncome = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/user/add-fund`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch daily income");

        const json = await res.json();

        if (json.success) {
          setDailyIncome(json.daily_income || 0);
        } else {
          setDailyIncome(0);
        }
      } catch (e) {
        console.error("Daily income error:", e);
        setDailyIncome(0);
      }
    };

    fetchDailyIncome();
  }, []);

  // Fetch wallet address function
  const fetchWalletAddress = async () => {
    try {
      setFetchingAddress(true);
      setDebugInfo("Fetching address from API...");

      const token = localStorage.getItem("token");

      if (!token) {
        setDebugInfo("No token found");
        router.push("/login");
        return;
      }

      console.log("Fetching wallet address from:", `${API}/payment-address`);

      const response = await fetch(`${API}/payment-address`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("API Response status:", response.status);

      const data = await response.json();
      console.log("API Response data:", data);

      if (data.success && data.data?.usdt_address) {
        setDebugInfo(
          `Address received: ${data.data.usdt_address.substring(0, 20)}...`
        );
        setWalletAddress({
          id: data.data.id,
          usdt_address: data.data.usdt_address,
          qr_code: data.data.qr_code || null,
        });
      } else {
        setDebugInfo("No address in response");
        setWalletAddress(null);
      }
    } catch (error) {
      console.error("Error fetching wallet address:", error);
      setDebugInfo(`Error: ${error.message}`);
      setWalletAddress(null);
    } finally {
      setFetchingAddress(false);
    }
  };

  //  Fetch wallet address when step 2 opens
  useEffect(() => {
    if (showDepositPopup && step === 2 && !walletAddress) {
      fetchWalletAddress();
    }
  }, [showDepositPopup, step]);

  //  Handle Deposit Click - Opens popup with $20 auto-filled
  const handleDepositClick = () => {
    console.log("Deposit button clicked");
    setShowDepositPopup(true);
    setStep(1);
    setAmount("20");
    setTransactionHash("");
    setDebugInfo("Deposit popup opened");
  };

  const handleContinueToPayment = () => {
    console.log("Continue to payment clicked");
    if (parseFloat(amount) >= 1) {
      setStep(2);
      setDebugInfo("Moving to step 2");
    } else {
      alert("Minimum deposit amount is $1 USDT");
    }
  };

  const handleCopyAddress = () => {
    if (walletAddress?.usdt_address) {
      navigator.clipboard.writeText(walletAddress.usdt_address);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleSubmitFund = async () => {
    if (!amount || parseFloat(amount) < 1) {
      alert("Minimum deposit amount is $1 USDT");
      return;
    }

    if (!transactionHash.trim()) {
      alert("Transaction hash is required");
      return;
    }

    if (!walletAddress?.id) {
      alert("Payment address not found");
      return;
    }

    try {
      setSubmitting(true);

      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch(`${API}/add-fund`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount: parseFloat(amount),
          transaction_hash: transactionHash,
          payment_setting_id: walletAddress.id,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccessMessage(
          data.message || "Fund request submitted successfully!"
        );
        setShowSuccessPopup(true);
        setShowDepositPopup(false);
        setAmount("20");
        setTransactionHash("");
        setWalletAddress(null);

        // Auto close popup after 2.5 seconds
        setTimeout(() => {
          setShowSuccessPopup(false);
          window.location.reload();
        }, 2500); // 2500ms = 2.5 sec

        // Optional refresh
        window.location.reload();
      } else {
        alert(data.message || "Failed to submit fund request");
      }
    } catch (error) {
      console.error("Add fund error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewQR = () => {
    console.log("View QR clicked, walletAddress:", walletAddress);
    if (walletAddress?.usdt_address) {
      setShowQRPopup(true);
      setDebugInfo("QR popup opened");
    } else {
      setDebugInfo("No address to generate QR");
      alert("No wallet address available");
    }
  };

  const handleQuickAmount = (value) => {
    setAmount(value.toString());
  };

  // Close popup function
  const handleClosePopup = () => {
    setShowDepositPopup(false);
    setShowQRPopup(false);
    setStep(1);
    setAmount("20");
    setTransactionHash("");
    setDebugInfo("Popup closed");
  };

  // Debug info display
  const showDebug = process.env.NODE_ENV === "development";

  if (pageLoading) {
    return (
      <div className="asset1-page-loading">
        <div className="asset1-loading-container">
          <div className="asset1-loading-spinner"></div>
          <p className="asset1-loading-text">Loading your assets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="asset1-page">
      <div className="asset1-container">
        {/* User Profile Header */}
        <div className="asset1-user-header">
          <div className="asset1-user-info">
            <div className="asset1-avatar">
              {user?.name?.charAt(0) || user?.username?.charAt(0) || "U"}
            </div>
            <div className="asset1-user-details">
              <h3 className="asset1-username">{user?.username || "User"}</h3>
              <p className="asset1-member-since">
                Member since{" "}
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Unknown"}
              </p>
              {pageError && (
                <div className="asset1-error-message">{pageError}</div>
              )}
            </div>
          </div>
        </div>

        {/* BALANCE CARD */}
        <div className="asset1-card asset1-balance-card">
          <div className="asset1-balance-header">
            <h4>Your Balance</h4>
            <span className="asset1-badge">
              <CheckCircle size={14} /> Authenticated
            </span>
          </div>

          <div className="asset1-balance-amount">
            {Number(user?.wallet_balance || 0).toFixed(2)}
            <span className="asset1-dollar">$</span>
          </div>

          <div className="asset1-balance-stats">
            <div className="asset1-stat-item">
              <p className="asset1-stat-label">Funds Available</p>
              <span className="asset1-stat-value">
                ${user?.total_income || "0.00"}
              </span>
            </div>
            <div className="asset1-stat-item">
              <p className="asset1-stat-label">Today's Profits</p>
              <span className="asset1-stat-value">
                ${dailyIncome1.toFixed(2)}
              </span>
            </div>
          </div>

          {/* DEPOSIT BUTTON */}
          <div className="asset1-balance-actions">
            <button
              className="asset1-btn asset1-btn-dark"
              onClick={handleDepositClick}
            >
              <Wallet size={16} /> Add Fund
            </button>
            <Link className="asset1-btn asset1-btn-green" href="/withdraw">
              <CheckCircle size={16} /> Withdraw
            </Link>
          </div>
        </div>

        {/* USER STATISTICS */}
        <div className="asset1-card">
          <h4 className="asset1-section-title">User Statistics</h4>

          <div className="asset1-stats-grid">
            <div className="asset1-stat">
              <div className="asset1-icon asset1-icon-green">
                <Crown size={16} />
              </div>
              <p className="asset1-stat-title">Leadership Rank</p>
              <strong className="asset1-stat-value">
                {convertToGreek(user?.leadership_rank)}
              </strong>
            </div>

            <div className="asset1-stat">
              <div className="asset1-icon asset1-icon-blue">
                <Briefcase size={16} />
              </div>
              <p className="asset1-stat-title">Total Business</p>
              <strong className="asset1-stat-value">
                ${user?.total_business || "0.00"}
              </strong>
            </div>
          </div>
        </div>

        {/* TRANSACTIONS */}
<div className="asset1-card">
  <div className="asset1-transaction-header">
    <h4>Transactions</h4>
    {incomeHistory.length > 2 && (
      <span
        className="asset1-view-all"
        style={{ cursor: "pointer" }}
        onClick={() => setViewAllTransactions(!viewAllTransactions)}
      >
        {viewAllTransactions ? "Show Less" : "View All"}
      </span>
    )}
  </div>

  {incomeLoading ? (
    <div className="asset1-loading-section">
      <div className="asset1-loading-spinner"></div>
      <p>Loading transactions...</p>
    </div>
  ) : incomeHistory.length === 0 ? (
    <div className="asset1-empty">No transactions found.</div>
  ) : (
    <div className="asset1-history-list">
      {(viewAllTransactions ? incomeHistory : incomeHistory.slice(0, 2)).map(
        (item) => (
          <div
            className="asset1-history-item"
            key={`${item.source}-${item.id}`}
          >
            {/* LEFT */}
            <div className="asset1-history-left">
              <div className="asset1-history-type">
                <span>
                  {item.type}
                  {item.level_no && ` (Level ${item.level_no})`}
                </span>
              </div>

              <div className="asset1-history-date">
                {new Date(item.date || item.created_at).toLocaleDateString()}
              </div>
            </div>

            {/* RIGHT */}
            <div className="asset1-history-right">
              <div className="asset1-history-amount">
                ${Number(item.amount).toFixed(2)}
              </div>

              {/* ✅ STATUS */}
              <span
                className={`asset1-status ${getStatusClass(item.status)}`}
              >
                {item.status}
              </span>
            </div>
          </div>
        )
      )}
    </div>
  )}
</div>

      </div>

      {/* DEPOSIT POPUP */}
      {showDepositPopup && (
        <div className="asset1-popup-overlay" onClick={handleClosePopup}>
          <div
            className="asset1-deposit-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="asset1-popup-header">
              <h2>Add Funds to Wallet</h2>
              <button className="asset1-close-btn" onClick={handleClosePopup}>
                <X size={24} />
              </button>
            </div>

            <div className="asset1-popup-content">
              {step === 1 ? (
                // Step 1: Enter Amount
                <>
                  <div className="asset1-amount-input-group">
                    <label>Enter Amount (USDT)</label>
                    <div className="asset1-amount-input">
                      <span className="asset1-currency-sign">$</span>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        min="1"
                        step="0.01"
                      />
                    </div>

                    <div className="asset1-quick-amounts">
                      {[20, 50, 100, 200].map((value) => (
                        <button
                          key={value}
                          type="button"
                          className={`asset1-quick-amount-btn ${
                            amount === value.toString() ? "asset1-active" : ""
                          }`}
                          onClick={() => handleQuickAmount(value)}
                        >
                          ${value}
                        </button>
                      ))}
                    </div>

                    <p className="asset1-amount-note">
                      Minimum Add Fund: $10 USDT
                    </p>
                  </div>

                  <button
                    className="asset1-continue-btn"
                    onClick={handleContinueToPayment}
                    disabled={!amount || parseFloat(amount) < 1}
                  >
                    Continue to Payment
                  </button>
                </>
              ) : (
                // Step 2: Payment Details
                <>
                  {fetchingAddress ? (
                    <div className="asset1-loading-section">
                      <div className="asset1-loading-spinner"></div>
                      <p>Loading wallet address...</p>
                    </div>
                  ) : walletAddress?.usdt_address ? (
                    <>
                      <div className="asset1-payment-info">
                        <div className="asset1-payment-method">
                          <div className="asset1-method-icon">
                            <div className="asset1-usdt-icon">USDT</div>
                          </div>
                          <div className="asset1-method-details">
                            <h4>Tether (USDT)</h4>
                            <p>BSC (BEP20) Network</p>
                          </div>
                        </div>

                        <div className="asset1-wallet-address-section">
                          <div className="asset1-section-header">
                            <h4>Deposit Address</h4>
                          </div>

                          {/* PERMANENT FULL QR */}
                          <div className="asset1-permanent-qr">
                            <QRCodeCanvas
                              value={walletAddress.usdt_address}
                              size={220}
                              level="H"
                              includeMargin={true}
                              bgColor="#ffffff"
                              fgColor="#000000"
                            />
                            <p className="asset1-scan-text">
                              Scan to Add Fund USDT
                            </p>
                          </div>

                          <div className="asset1-address-display">
                            <code>{walletAddress.usdt_address}</code>
                            <button
                              className="asset1-copy-address-btn"
                              onClick={handleCopyAddress}
                            >
                              <Copy size={16} />
                              {copySuccess ? "Copied!" : "Copy"}
                            </button>
                          </div>
                        </div>

                        <div className="asset1-transaction-hash-input">
                          <label>Transaction Hash *</label>
                          <input
                            type="text"
                            value={transactionHash}
                            onChange={(e) => setTransactionHash(e.target.value)}
                            placeholder="Enter your transaction hash"
                            required
                          />
                          <small>
                            Enter the transaction hash from your wallet
                          </small>
                        </div>

                        <div className="asset1-instructions">
                          <h4>Instructions:</h4>
                          <ul>
                            <li>Send only USDT on BSC (BEP20) network</li>
                            <li>Minimum Add Fund: $10 USDT</li>
                            <li>Do NOT send other cryptocurrencies</li>
                            <li>Funds will be credited after confirmation</li>
                          </ul>
                        </div>
                      </div>

                      <div className="asset1-action-buttons">
                        <button
                          className="asset1-back-btn"
                          onClick={() => setStep(1)}
                        >
                          Back
                        </button>
                        <button
                          className="asset1-submit-btn"
                          onClick={handleSubmitFund}
                          disabled={submitting || !transactionHash.trim()}
                        >
                          {submitting ? "Submitting..." : "Submit Add Fund"}
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="asset1-error-section">
                      <div className="asset1-error-icon">
                        <AlertCircle size={40} color="#dc2626" />
                      </div>
                      <p>No active wallet address found</p>
                      <p className="asset1-error-desc">
                        {debugInfo || "Please try again or contact support"}
                      </p>
                      <button
                        className="asset1-retry-btn"
                        onClick={fetchWalletAddress}
                        disabled={fetchingAddress}
                      >
                        {fetchingAddress ? "Retrying..." : "Retry"}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* QR Code Popup */}
      {showQRPopup && walletAddress?.usdt_address && (
        <div
          className="asset1-popup-overlay"
          onClick={() => setShowQRPopup(false)}
        >
          <div className="asset1-qr-popup" onClick={(e) => e.stopPropagation()}>
            <div
              className="asset1-popup-header"
              style={{ position: "relative" }}
            >
              <h3 style={{ margin: 0 }}>Add Fund USDT</h3>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  fontSize: "14px",
                  color: "#22b8a0",
                  fontWeight: "700",
                  background: "rgba(34, 184, 160, 0.1)",
                  padding: "4px 12px",
                  borderRadius: "20px",
                }}
              >
                ${amount}
              </div>
              <button
                className="asset1-close-btn"
                onClick={() => setShowQRPopup(false)}
              >
                <X size={24} />
              </button>
            </div>

            <div className="asset1-qr-content">
              {/* Network Info */}
              <div className="asset1-network-info">
                <div className="asset1-method-icon">
                  <div className="asset1-usdt-icon">USDT</div>
                </div>
                <div className="asset1-network-details">
                  <h4>Tether (USDT)</h4>
                  <p>BSC (BEP20) Network</p>
                </div>
              </div>

              {/* QR Code Container */}
              <div className="asset1-qr-code-container">
                <div className="asset1-qr-code-wrapper">
                  <QRCodeCanvas
                    value={walletAddress.usdt_address}
                    size={200}
                    level="H"
                    bgColor="#ffffff"
                    fgColor="#000000"
                    renderAs="canvas"
                  />
                </div>
                <div className="asset1-scan-text">Scan to Add Fund</div>
              </div>

              {/* Address Display */}
              <div className="asset1-qr-address-section">
                <div className="asset1-address-label">Wallet Address:</div>
                <div className="asset1-address-display">
                  <code className="asset1-address-text">
                    {walletAddress.usdt_address}
                  </code>
                  <button
                    className="asset1-copy-btn"
                    onClick={handleCopyAddress}
                  >
                    <Copy size={16} />
                    {copySuccess ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Instructions */}
              <div className="asset1-qr-instructions">
                <h4>Instructions:</h4>
                <ul>
                  <li>Open your wallet app and scan the QR code</li>
                  <li>Send only USDT on BSC (BEP20) network</li>
                  <li>Minimum Add Fund: $10 USDT</li>
                  <li>Do NOT send other cryptocurrencies</li>
                  <li>Contact support if you face any issues</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      {showSuccessPopup && (
        <div className="asset1-popup-overlay">
          <div className="asset1-success-popup">
            <div className="asset1-success-icon">
              <CheckCircle size={60} color="#16a34a" />
            </div>

            <h2>Success!</h2>
            <p>{successMessage}</p>
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <BottomNav />
    </div>
  );
}
