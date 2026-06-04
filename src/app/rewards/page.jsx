"use client";

import "../rewards/rewards.css";
import BottomNav from "../../components/BottomNav";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { CheckCircle, Clock, Star, Trophy, Award, Filter } from "lucide-react";

/* 🔹 MASTER REWARD LIST (ALL REWARDS) */
const ALL_REWARDS = [
  { name: "Android Mobile", value: 5000 },
  { name: "Laptop", value: 10000 },
  { name: "iPad", value: 25000 },
  { name: "iPhone 17 Pro", value: 50000 },
  { name: "60 gm Gold", value: 100000 },

  { name: "Kia Sonet", value: 300000 },
  { name: "Mahindra SUV", value: 600000 },
  { name: "Fortuner", value: 1000000 },
  { name: "Mercedes Benz", value: 1500000 },
  { name: "Range Rover", value: 2500000 },

  { name: "4 BHK Villa", value: 5000000 },
];

const rewardImages = {
  "Android Mobile": "/alphabits/images/android.jpg",
  "Laptop": "/alphabits/images/laptop.avif",
  "iPad": "/alphabits/images/ipad.png",
  "iPhone 17 Pro": "/alphabits/images/iphone.webp",
  "60 gm Gold": "/alphabits/images/gold.webp",

  "Kia Sonet": "/alphabits/images/kia-sonet.avif",
  "Mahindra SUV": "/alphabits/images/mahindra.avif",
  "Fortuner": "/alphabits/images/fortuner.avif",
  "Mercedes Benz": "/alphabits/images/mercedes-benz.avif",
  "Range Rover": "/alphabits/images/range-rover.avif",

  "4 BHK Villa": "/alphabits/images/villa.jpeg",
};

const categories = {
  // Electronics: "#667eea",
  Vehicles: "#10B981",
  Property: "#F59E0B",
  Other: "#8B5CF6",
};

export default function Rewards() {
  const router = useRouter();
  const [achievements, setAchievements] = useState([]);
  const [filteredAchievements, setFilteredAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [pageLoading, setPageLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    totalValue: 0,
  });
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

  const API = process.env.NEXT_PUBLIC_API_URL;

  const getCategory = (name) => {
    if (name.includes("Mobile") || name.includes("Laptop") || name.includes("iPad") || name.includes("iPhone") || name.includes("Gold"))
      return "";
    if (name.includes("Kia") || name.includes("Mahindra") || name.includes("Fortuner") || name.includes("Mercedes") || name.includes("Range"))
      return "";
    if (name.includes("Villa") || name.includes("BHK")) return "";
    return "";
  };

  /* 🔹 FETCH + MERGE DATA */
  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    setPageLoading(false);
    router.replace("/login");
    return;
  }

  const fetchRewards = async () => {
    try {
      const res = await fetch(`${API}/my-achievements`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const json = await res.json();
      const wins = json?.wins || [];

      const merged = ALL_REWARDS.map((reward) => {
        const achieved = wins.find((w) => w.reward_name === reward.name);
        return {
          reward_name: reward.name,
          reward_value: reward.value,
          status: achieved?.status || "Not Achieved",
          achieved_date: achieved?.achieved_date || null,
        };
      });

      setAchievements(merged);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setPageLoading(false); // ✅ MUST
    }
  };

  fetchRewards();
}, [API, router]);


  /* 🔹 FILTER LOGIC */
  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredAchievements(achievements);
    } else if (activeFilter === "approved") {
      setFilteredAchievements(achievements.filter((i) => i.status === "Approved"));
    } else if (activeFilter === "pending") {
      setFilteredAchievements(achievements.filter((i) => i.status === "Pending"));
    } else {
      setFilteredAchievements(achievements.filter((i) => getCategory(i.reward_name) === activeFilter));
    }
  }, [activeFilter, achievements]);

   if (pageLoading) {
    return (
      <div className="asset1-page-loading">
        <div className="asset1-loading-container">
          <div className="asset1-loading-spinner"></div>
          <p className="asset1-loading-text">Loading your rewards...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-reward1">
      <div className="container-reward1">

        {/* HEADER */}
        <div className="header-section-reward1">
          <div className="trophy-container-reward1">
            <Trophy className="trophy-icon-reward1" size={40} />
          </div>
          <h1 className="title-reward1">My Achievements</h1>
          <p className="subtitle-reward1">Your hard work rewarded!</p>
        </div>

      
        {/* GRID */}
        <div className="grid-box-reward1">
          {loading ? (
            <p style={{ textAlign: "center" }}>Loading...</p>
          ) : (
            <div className="achievements-grid-reward1">
              {filteredAchievements.map((item, index) => {
                const isApproved = item.status === "Approved";
                const isPending = item.status === "Pending";
                const image = rewardImages[item.reward_name];

                return (
                  <div 
                    key={index} 
                    className={`achievement-card-reward1 ${isApproved ? "approved-reward1" : isPending ? "pending-reward1" : ""}`}
                  >
                    
                    <div 
                      className="category-badge-reward1" 
                      style={{ background: categories[getCategory(item.reward_name)] }}
                    >
                      {getCategory(item.reward_name)}
                    </div>

                    {/* STATUS BADGE ONLY IF ACHIEVED */}
                    {(isApproved || isPending) && (
                      <div className={`status-badge-reward1 ${isApproved ? "approved-badge-reward1" : "pending-badge-reward1"}`}>
                        {isApproved ? "Approved" : "Pending"}
                      </div>
                    )}

                    <div className="image-container-reward1">
                      <Image 
                        className="reward-image-reward1"
                        src={image} 
                        alt={item.reward_name} 
                        width={120} 
                        height={120} 
                      />
                    </div>

                    <div className="reward-details-reward1">
                      <h3 className="reward-title-reward1">{item.reward_name}</h3>
                      <div className="reward-value-reward1">${item.reward_value.toLocaleString()}</div>
                    </div>

                    {isApproved && (
                      <div className="approved-tick-reward1">
                        <CheckCircle size={32} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
      <BottomNav />
      </div>

    </div>
  );
}