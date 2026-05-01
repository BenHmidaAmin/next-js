import Image from "next/image";
import Link from "next/link";
import "./globals.css";
export default function Home() {

return (
    <div className="home-page">
 
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">A9wa web dev fel sobkha</h1>
          <p className="hero-subtitle">
            mar7ba bikom fi boutique LiroLiro
          </p>
          <div className="hero-buttons">
            <Link href="/about" className="btn-primary">Learn More</Link>
            <Link href="/contact" className="btn-secondary">Get in Touch</Link>
          </div>
        </div>

      
        <div className="hero-image">
<img 
    src="https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg" 
    alt="Modern Web Development Background" 
    className="hero-bg"
  />
        </div>
      </section>

  
      <section className="features">
        <h2>Chnowa Na3mlo</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Modern Design</h3>
            <p>Clean, minimal, and beautiful interfaces that users love.</p>
          </div>
          <div className="feature-card">
            <h3>Fast Performance</h3>
            <p>Lightning-fast websites built with Next.js and optimized code.</p>
          </div>
          <div className="feature-card">
            <h3>Full Responsive</h3>
            <p>Perfect experience on mobile, tablet, and desktop.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
