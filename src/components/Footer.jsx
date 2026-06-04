import Image from "next/image";
import Link from "next/link";
import "../components/footer.css";
import { FaTelegramPlane, FaYoutube } from "react-icons/fa";
import { BiMessageRoundedDots } from "react-icons/bi";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <div className="footer-logo">
            <Image src="/alphabits/images/logo.png" alt="ArrayBlocks" width={40} height={40} />
            
          </div>
          <p className="footer-desc">
            Secure, real-time cloud mining. Built for performance and simplicity.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>PRODUCT</h4>
          <ul>
            <li><Link href="/#home">Home</Link></li>
            <li><Link href="/">Add Wallet</Link></li>
            <li><Link href="/">Wallet</Link></li>
            <li><Link href="/">Help Center</Link></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>COMPANY</h4>
          <ul>
            <li><Link href="/#home">About</Link></li>
            <li><Link href="/">Careers</Link></li>
            <li><Link href="/">Blog</Link></li>
            <li><Link href="/">Press</Link></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>STAY IN TOUCH</h4>

          <div className="footer-subscribe">
        
            <input type="email" placeholder="✉ Email address" />
            <button>Subscribe</button>
          </div>

          <div className="footer-socials">
            <a href="#"><BiMessageRoundedDots size={20} /></a>
            <a href="#"><FaTelegramPlane size={20} color="#27A7E7" /></a>
            <a href="#"><FaYoutube size={20} color="#f62808ff" /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 ArrayBlocks. All rights reserved.
      </div>
    </footer>
  );
}
