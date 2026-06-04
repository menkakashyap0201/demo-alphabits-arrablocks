"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, HelpCircle, ChevronDown, Search } from "lucide-react";
import "./help.css";

export default function HelpPage() {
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
    <div className="help-page-help">
      <div className="help-container-help">

        {/* Header */}
        <div className="help-header-help">
          <Link href="/profile" className="icon-btn-help">
            <ArrowLeft size={18} />
          </Link>
          <h2>ArrayBlocks Help Center</h2>
          <button className="icon-btn-help1">
            
          </button>
        </div>

        {/* Intro */}
        <div className="help-intro-help">
          <p>
            Welcome to ArrayBlocks. Here you’ll find answers related to investments,
            data services, rewards, and leadership income.
          </p>

          

          {/* FAQ Sections */}
          <Section title="General Information">
            <FAQ
              q="What is ArrayBlocks?"
              a="ArrayBlocks is a structured data-driven platform providing operational data services connected to the Bitcoin mining ecosystem."
              open
            />
            <FAQ
              q="How does ArrayBlocks generate revenue?"
              a="Revenue is generated through data entry, data validation, reporting, and operational support services."
            />
            <FAQ
              q="Is my investment tracked securely?"
              a="Yes. All investments and earnings are tracked securely through your authenticated account."
            />
          </Section>

          <Section title="Investment & ROI">
            <FAQ
              q="How does daily ROI work?"
              a="Daily ROI is generated from service-based revenue and credited automatically based on your active investment package."
            />
            <FAQ
              q="What is the maximum return?"
              a="Each investment package offers returns up to 250% of the invested amount."
            />
            <FAQ
              q="Can I withdraw daily earnings?"
              a="Yes. Earnings can be withdrawn based on platform withdrawal rules."
            />
          </Section>

          <Section title="Leadership & Rewards">
            <FAQ
              q="What is the 40% / 60% leadership rule?"
              a="Only 40% business can be counted from one strong leg, while the remaining 60% must come from other team legs."
            />
            <FAQ
              q="What are leadership bonuses?"
              a="Leadership bonuses are weekly rewards based on achieved ranks and balanced team performance."
            />
            <FAQ
              q="What achievement rewards are available?"
              a="Rewards range from smartphones and watches to luxury cars and villas based on total business volume."
            />
          </Section>

          <Section title="Future Roadmap">
            <FAQ
              q="Is ArrayBlocks launching a utility coin?"
              a="Yes. A utility-based digital coin is planned for internal operations, service settlements, and rewards."
            />
          </Section>
        </div>


      </div>
    </div>
  );
}

/* FAQ Component */
function FAQ({ q, a, open }) {
  return (
    <details className="faq-item-help" open={open}>
      <summary>
        {q}
        <ChevronDown size={18} />
      </summary>
      {a && <p>{a}</p>}
    </details>
  );
}

/* Section Wrapper */
function Section({ title, children }) {
  return (
    <div className="faq-section-help">
      <h4>{title}</h4>
      {children}
    </div>
  );
}
