"use client";

import { Cpu, Users, TrendingUp } from "lucide-react";
import "../upgrade/upgrade.css";
import BottomNav from "../../components/BottomNav";
import { useEffect, useState } from "react";

const miners = [
  {
    name: "CPU Miner X1",
    color: "green",
    progress: 75,
    price: "$10 - $499",
    
    profit: "0.4%",
  },
  {
    name: "CPU Miner X2",
    color: "blue",
    progress: 0,
    price: "$500 - $2,499",
    
    profit: "0.5%",
  },
  {
    name: "CPU Miner X3",
    color: "purple",
    progress: 0,
    price: "$2,500 - $4,999",
    
    profit: "0.6%",
  },
];

export default function UpgradePage() {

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
  return (
    <div className="upgrade-page">
        <div className="upgrade-container">
      {/* Header */}
      <div className="upgrade-header">
        <h2>Miner Ranks</h2>
        <div className="rank-badge">
          Current Rank
          <span>Not yet ranked</span>
        </div>
      </div>

      {/* Miner Cards */}
      {miners.map((m, i) => (
        <div className="miner-card" key={i}>
          <div className="miner-top">
            <div className={`miner-icon ${m.color}`}>
              <Cpu size={18} />
            </div>
            <h3>{m.name}</h3>
            <span className="pending">Pending</span>
          </div>

          <div className="progress-wrap">
            <span>Progress</span>
            <span>{m.progress}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${m.progress}%` }}
            />
          </div>

          <div className="miner-info">
            <div>
              <p>{m.price}</p>
              {/* <p>
                <Users size={14} /> Direct: {m.direct}
              </p> */}
            </div>

            {/* <div>
              <p>
                <TrendingUp size={14} /> Downline: {m.downline}
              </p>
              <p>Team: {m.team}</p>
            </div> */}
          </div>

          <div className="profit">
            Daily Profit: {m.profit}
          </div>
        </div>
      ))}
    </div>
     {/* Bottom Nav */}
          <BottomNav />
    </div>
  );
}
