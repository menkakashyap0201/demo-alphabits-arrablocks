"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState } from "react";
import Image from "next/image";
import "../app/globals.css";
import { FaBolt, FaShieldAlt, FaRocket } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { HiOutlinePlay } from "react-icons/hi2";
import { FiHelpCircle } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { HiChevronDown } from "react-icons/hi2";
import { FaTelegramPlane, FaRegCommentDots, FaYoutube } from "react-icons/fa";

const features = [
  {
    icon: <FaBolt />,
    title: "Data-Driven Operations",
    description:
      "Real-time data entry and validation services for Bitcoin mining ecosystem.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure & Verified",
    description:
      "Structured validation processes with secure fund handling and transparent reporting.",
  },
  {
    icon: <FaRocket />,
    title: "Performance Rewards",
    description:
      "Daily ROI, leadership bonuses, and milestone rewards for consistent performance.",
  },
];

const steps = [
  {
    title: "Invest in ArrayBlocks",
    description:
      "Choose your investment package, fund your account, and start earning daily returns.",
  },
  {
    title: "Earn Daily Returns",
    description:
      "Receive daily ROI based on your investment tier. Leadership and referral bonuses add extra income.",
  },
  {
    title: "Withdraw & Reinvest",
    description:
      "Withdraw earnings anytime or reinvest to grow your business volume and unlock higher rewards.",
  },
];

const plans = [
  {
    name: "CPU MINER X1",
    profit: "Daily ROI: 0.4%",
    range: "$10 – $499",
    maxReturn: "Up to 250%",
    popular: false,
  },
  {
    name: "CPU MINER X2",
    profit: "Daily ROI: 0.5%",
    range: "$500 – $2,499",
    maxReturn: "Up to 250%",
    popular: true,
  },
  {
    name: "CPU MINER X3",
    profit: "Daily ROI: 0.6%",
    range: "$2,500 – $4,999",
    maxReturn: "Up to 250%",
    popular: false,
  },
];

export default function Home() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    {
      q: "What is ArrayBlocks?",
      a: "ArrayBlocks is a structured, data-driven platform providing operational data services for the Bitcoin mining ecosystem.",
    },
    {
      q: "How are returns generated?",
      a: "Returns are generated through service-based compensation from data processing, validation, and reporting services.",
    },
    {
      q: "Can I withdraw anytime?",
      a: "Yes, you can withdraw your earnings anytime once the minimum withdrawal amount is reached.",
    },
  ];
  return (
    <>
      <Header />
      <section className="hero" id="home">
        <div className="hero-main">
          {/* LEFT CONTENT */}
          <div className="hero-left">
            <span className="trust-badge">● Trusted Platform</span>

            <h1 className="hero-title">
              Invest Smarter. <span>Earn Consistently.</span>
            </h1>

            <p className="hero-desc">
              Join ArrayBlocks — a structured, data-driven platform built to
              deliver sustainable returns through operational data services in
              the Bitcoin mining ecosystem.
            </p>

            <div className="hero-points">
              <div>
                <FaCheckCircle color="rgb(34,179,166)" size={24} /> Daily ROI up
                to 0.6%
              </div>
              <div>
                <FaCheckCircle color="rgb(34,179,166)" size={24} /> Leadership
                Bonuses
              </div>
              <div>
                <FaCheckCircle color="rgb(34,179,166)" size={24} /> Milestone
                Rewards
              </div>
              <div>
                <FaCheckCircle color="rgb(34,179,166)" size={24} /> Secure &
                Transparent
              </div>
            </div>

            <div className="hero-buttons">
              {/* Get Started Button */}
              <a href="/signup" className="primary-btn">
                Get Started →
              </a>

              {/* View Plans PDF Button */}
              <a
                href="/alphabits/images/ArrayBlocks.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                View Plans
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hero-rightbox">
            <Image
              src="/alphabits/images/home.png"
              alt="ArrayBlocks Dashboard"
              width={389}
              height={329}
              priority
            />
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-header">
          <h2>Why Choose ArrayBlocks?</h2>
          <p>
            A sustainable platform combining data services, structured rewards,
            and long-term utility development.
          </p>
        </div>

        <div className="features-cards">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
                <h3>{feature.title}</h3>
              </div>

              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works" id="how-it-works">
        <div className="how-it-works-header">
          <h2>How ArrayBlocks Works</h2>
          <p>Three simple steps to start earning with ArrayBlocks.</p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="number-circle">{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cpu-section" id="plans">
        <span className="badge">
          <FaShieldAlt size={15} color="rgb(34,179,166)" />
          Transparent Investment Plans
        </span>
        <h2>
          Choose Your <span>Investment Plan</span>
        </h2>
        <p className="subtitle">
          Clear investment ranges with fixed daily ROI. Maximum returns capped
          at 250% of invested amount.
        </p>

        <div className="grid">
          {plans.map((plan, i) => (
            <div key={i} className={`card ${plan.popular ? "popular" : ""}`}>
              {plan.popular && <div className="popular-tag">POPULAR</div>}

              <h3>{plan.name}</h3>
              <p className="profit">{plan.profit}</p>

              <div className="row">
                <span>Investment Range</span>
                <strong>{plan.range}</strong>
              </div>

              <div className="mini-boxes">
                <div>
                  <small>Daily ROI</small>
                  <strong>{plan.profit.split(": ")[1]}</strong>
                </div>
                <div>
                  <small>Max Return</small>
                  <strong>{plan.maxReturn}</strong>
                </div>
              </div>

              <div className="row">
                <span>Return Cap</span>
                <strong>{plan.maxReturn}</strong>
              </div>

              <button className="select-btn">Select {plan.name}</button>
            </div>
          ))}
        </div>

        <p className="footer-note">
          Returns are based on service revenue and are distributed daily. Actual
          performance may vary.
        </p>
      </section>

      <section className="hero-ui">
        <div className="hero-container">
          {/* LEFT SIDE */}
          <div className="hero-left">
            <h1 className="hero-title">Structured Leadership & Rewards</h1>

            <p className="hero-desc">
              ArrayBlocks offers multi-level leadership bonuses, weekly rewards,
              and milestone gifts—from gadgets to luxury cars and villas.
            </p>

            <div className="hero-buttons">
              <button className="btn-primary">View Leadership Plan →</button>

              <button className="btn-outline">
                <FiHelpCircle size={18} />
                Achievement Rewards
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="hero-right">
            <div className="dashboard-card">
              <div className="dash-header">
                <div>
                  <h4>ArrayBlocks Dashboard</h4>
                  <span>Track Returns & Bonuses</span>
                </div>

                <div className="dash-icons">
                  <div className="circle-icon">
                    <FiHelpCircle />
                  </div>
                  <div className="circle-icon active">
                    <FiUser />
                  </div>
                </div>
              </div>

              <div className="balance-card">
                <p>Your Balance</p>
                <h2>
                  0.00 <span>USDT</span>
                </h2>

                <div className="rates">
                  <div>
                    <small>Daily ROI</small>
                    <strong>0.4% - 0.6%</strong>
                  </div>
                  <div>
                    <small>Leadership Bonus</small>
                    <strong>Weekly</strong>
                  </div>
                </div>

                <button className="start-btn">
                  <HiOutlinePlay size={20} />
                  INVEST NOW
                </button>
              </div>

              <div className="boost-card">
                <h5>
                  <span className="boost-icon">⚡</span>
                  MILESTONE REWARDS
                </h5>

                <div className="boost-grid">
                  <div className="boost-box">
                    <strong>GOLD REWARD</strong>
                    <p>60 gm Gold at $100k Volume</p>
                  </div>
                  <div className="boost-box purple">
                    <strong>LUXURY CAR</strong>
                    <p>Mercedes Benz at $1.5M Volume</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* faq section */}
      <section className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <p className="faq-subtitle">Quick answers about ArrayBlocks platform.</p>

        <div className="faq-box">
          {faqs.map((item, index) => (
            <div key={index} className="faq-item">
              <button
                className="faq-question"
                onClick={() => setOpen(open === index ? null : index)}
              >
                <span>{item.q}</span>
                <HiChevronDown
                  className={`arrow ${open === index ? "rotate" : ""}`}
                />
              </button>

              {open === index && <div className="faq-answer">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* call to section */}
      <section className="cta-section">
        <div className="cta-box">
          <h2 className="cta-title">Ready to Invest with ArrayBlocks?</h2>
          <p className="cta-subtitle">
            Join a structured, data-driven platform with sustainable returns and
            transparent rewards.
          </p>

          <div className="cta-buttons">
            {/* Get Started Button */}
            <a href="/signup" className="cta-primary">
              Get Started →
            </a>

            {/* View Business Plan PDF */}
            <a
              href="/alphabits/images/ArrayBlocks.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-outline"
            >
              View Business Plan
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
