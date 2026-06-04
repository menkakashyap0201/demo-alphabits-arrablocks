"use client";

import { useState } from "react";
import "../terms/terms.css";
import { FaFileAlt } from "react-icons/fa";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaQuestion } from "react-icons/fa6";
import Link from "next/link";

export default function TermsPage() {
  const [accepted, setAccepted] = useState(false);

  // 🔐 Auth token usage
  const token =
    typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

  return (
    <div className="terms-wrapper-term">
      <div className="termsbox-term">

        {/* Header */}
        <div className="terms-header-term">
          <Link href="/profile" className="icon-btn-term">
            <IoMdArrowRoundBack color="black" size={25} className="icon-term" />
          </Link>
          <h2>Terms</h2>
          <Link href="/help" className="icon-btn-term">
            <FaQuestion color="black" size={22} className="iconquestion-term" />
          </Link>
        </div>

        {/* Card */}
        <div className="terms-card-term">
          <div className="terms-title-term">
            <span className="doc-icon-term">
              <FaFileAlt color="#2bb0a8" size={25} />
            </span>
            <div>
              <h3>ArrayBlocks – Terms & Conditions</h3>
              <p>Last updated: 16 Oct 2025</p>
            </div>
          </div>

          <div className="terms-content-term">
            <h4>1. Introduction</h4>
            <p>
              ArrayBlocks is a structured, data-driven platform providing
              operational data services connected to the Bitcoin mining
              ecosystem. By accessing or using ArrayBlocks, you agree to comply
              with these Terms & Conditions.
            </p>

            <h4>2. Eligibility & Account Responsibility</h4>
            <ul>
              <li>You must be legally eligible to use digital service platforms.</li>
              <li>Accurate information must be provided during registration.</li>
              <li>You are responsible for maintaining account security.</li>
            </ul>

            <h4>3. Platform Services</h4>
            <ul>
              <li>Data entry, data validation, and reporting services.</li>
              <li>Investment-based participation linked to service revenue.</li>
              <li>Leadership and referral-based incentive programs.</li>
            </ul>

            <h4>4. Investment & Returns Disclaimer</h4>
            <p>
              Returns generated on ArrayBlocks are service-based and not fixed.
              Daily ROI and rewards depend on operational performance and
              platform sustainability. ArrayBlocks does not guarantee profits.
            </p>

            <h4>5. Risk Disclosure</h4>
            <p>
              Participation involves financial and operational risks. Market,
              technical, or regulatory changes may impact returns. Users
              acknowledge and accept these risks.
            </p>

            <h4>6. Prohibited Activities</h4>
            <ul>
              <li>Fraud, manipulation, or misrepresentation</li>
              <li>Unauthorized system access or data abuse</li>
              <li>Violation of applicable laws or regulations</li>
            </ul>

            <h4>7. Rewards, Leadership & Achievements</h4>
            <p>
              Leadership income, level bonuses, and achievement rewards are
              subject to qualification criteria, balanced business rules, and
              periodic review by ArrayBlocks.
            </p>

            <h4>8. Limitation of Liability</h4>
            <p>
              ArrayBlocks shall not be held liable for indirect, incidental, or
              consequential losses arising from platform usage.
            </p>

            <h4>9. Changes to Terms</h4>
            <p>
              ArrayBlocks reserves the right to modify these Terms at any time.
              Continued use of the platform constitutes acceptance of updates.
            </p>

            <h4>10. Contact & Support</h4>
            <p>
              For questions or support, contact us at
              <strong> support@arrayblocks.app</strong>
            </p>
          </div>
        </div>

        {/* Checkbox */}
        {/* <div className="terms-checkbox-term">
          <input
            type="checkbox"
            id="agree"
            checked={accepted}
            onChange={() => setAccepted(!accepted)}
          />
          {/* <label htmlFor="agree">
            I have read and agree to the ArrayBlocks Terms & Conditions.
          </label> */}
        {/* </div> */} 

        {/* Fixed Button */}
        {/* <button
          className={`accept-btn-term ${accepted ? "active" : ""}`}
          disabled={!accepted}
          onClick={() => {
            if (!token) {
              alert("Please login to continue.");
            } else {
              alert("Terms accepted successfully.");
            }
          }}
        >
          Accept & Continue
        </button> */}

      </div>
    </div>
  );
}
