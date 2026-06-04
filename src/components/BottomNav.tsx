"use client";

import "./BottomNav.css";
import { FiAward, FiUsers, FiSettings } from "react-icons/fi";
import { LuWallet, LuPickaxe } from "react-icons/lu";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function BottomNav() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="bottomNav">
      <div onClick={() => router.push("/rewards")}>
        <div className="icondiv">
          <FiAward className="fiicon" />
        </div>
        <span>Rewards</span>
      </div>

      <div onClick={() => router.push("/referral")}>
        <div className="icondiv">
          <FiUsers className="fiicon" />
        </div>
        <span>Referral</span>
      </div>

      <div onClick={() => router.push("/mine")} className="mineWrapper">
        <div className="outerCircle">
          <div className="innerCircle">
            <LuPickaxe className="icon" />
          </div>
        </div>
        <span className="mine">Mine</span>
      </div>

      <div onClick={() => router.push("/asset")}>
        <div className="icondiv">
          <LuWallet className="fiicon" />
        </div>
        <span>Asset</span>
      </div>

      <div onClick={() => router.push("/upgrade")}>
        <div className="icondiv">
          <FiSettings className="fiicon" />
        </div>
        <span>Upgrade</span>
      </div>
    </nav>
  );
}
