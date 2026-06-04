"use client";

import Link from "next/link";
import "../components/header.css";
import Image from "next/image";

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <span className="logo-icon">
            <Image
                src="/alphabits/images/logo.png"
                alt="ArrayBlocks Logo"
                width={40}
                height={40}
                priority
            />
            </span>

        
        </div>

        {/* Navigation */}
        <nav className="nav">
          <Link href="/#home">Home</Link>
          <Link href="/#how-it-works">How It Works</Link>
          <Link href="/#plans">Plans</Link>
          <Link href="#">Help</Link>
        </nav>

        {/* Buttons */}
        <div className="auth-buttons">
         
          <Link href="/login"><button className="login-btn">Login</button></Link>
          <Link href="/register"><button className="signup-btn">Sign up</button></Link>
        </div>
      </div>
    </header>
  );
}
