"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Home() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const options = [
    {
      label: "User Onboarding",
      path: "/onboard",
      description: "Complete registration and account setup with guided assistance.",
      icon: "👤",
      color: "from-blue-500 to-cyan-500"
    },
    {
      label: "Admin Portal", 
      path: "/admin",
      description: "Comprehensive system management and user administration tools.",
      icon: "⚙️",
      color: "from-purple-500 to-pink-500"
    },
    {
      label: "User Login",
      path: "/login", 
      description: "Secure authentication with multi-factor protection.",
      icon: "🔐",
      color: "from-amber-500 to-orange-500"
    },
    {
      label: "Locker Access",
      path: "/locker",
      description: "Instant facial recognition locker access and management.",
      icon: "📦",
      color: "from-emerald-500 to-teal-500"
    },
  ];

  return (
    <>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.6;
          color: #1f2937;
          overflow-x: hidden;
        }

        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f0c29 0%, #24243e 50%, #313862 100%);
          position: relative;
          overflow: hidden;
        }

        .container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(236, 72, 153, 0.2) 0%, transparent 50%);
          z-index: 0;
        }

        .floating-shapes {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 1;
        }

        .shape {
          position: absolute;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.1));
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }

        .shape:nth-child(1) {
          width: 80px;
          height: 80px;
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        .shape:nth-child(2) {
          width: 120px;
          height: 120px;
          top: 60%;
          right: 10%;
          animation-delay: 2s;
        }

        .shape:nth-child(3) {
          width: 60px;
          height: 60px;
          top: 80%;
          left: 20%;
          animation-delay: 4s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        .header {
          background: rgba(15, 12, 41, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(139, 92, 246, 0.2);
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.75rem;
          font-weight: 800;
          background: linear-gradient(135deg, #fff, #e0e7ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .logo-icon {
          font-size: 2rem;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
        }

        .cta-button {
          background: linear-gradient(135deg, #8b5cf6, #3b82f6);
          color: white;
          padding: 0.875rem 2rem;
          border: none;
          border-radius: 50px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 25px rgba(139, 92, 246, 0.4);
          position: relative;
          overflow: hidden;
          font-size: 0.95rem;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .cta-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.7s;
        }

        .cta-button:hover::before {
          left: 100%;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 35px rgba(139, 92, 246, 0.6);
          background: linear-gradient(135deg, #7c3aed, #2563eb);
        }

        .hero {
          text-align: center;
          padding: 8rem 2rem 6rem;
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-block;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.1));
          backdrop-filter: blur(10px);
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          color: #e0e7ff;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 2rem;
          border: 1px solid rgba(139, 92, 246, 0.3);
        }

        .hero-title {
          font-size: 4.5rem;
          font-weight: 900;
          color: white;
          margin-bottom: 2rem;
          line-height: 1.1;
          letter-spacing: -0.02em;
          text-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
        }

        .hero-title span {
          background: linear-gradient(135deg, #8b5cf6, #3b82f6, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.375rem;
          color: rgba(255, 255, 255, 0.9);
          max-width: 700px;
          margin: 0 auto 3rem;
          font-weight: 400;
          line-height: 1.7;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 3rem;
          margin-top: 4rem;
        }

        .stat {
          text-align: center;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: #8b5cf6;
          display: block;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .stat-label {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.8);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 0.5rem;
        }

        .main-content {
          padding: 2rem;
          position: relative;
          z-index: 2;
          flex-grow: 1;
        }

        .section-title {
          text-align: center;
          font-size: 2.25rem;
          font-weight: 700;
          color: white;
          margin-bottom: 3rem;
          position: relative;
          display: inline-block;
          left: 50%;
          transform: translateX(-50%);
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 25%;
          width: 50%;
          height: 4px;
          background: linear-gradient(90deg, transparent, #8b5cf6, transparent);
          border-radius: 2px;
        }

        .options-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .option-card {
          background: rgba(15, 12, 41, 0.6);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 3rem 2.5rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2), 0 5px 15px rgba(139, 92, 246, 0.1);
          position: relative;
          overflow: hidden;
          opacity: ${isMounted ? 1 : 0};
          transform: ${isMounted ? 'translateY(0)' : 'translateY(30px)'};
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .option-card:nth-child(1) { transition-delay: 0.1s; }
        .option-card:nth-child(2) { transition-delay: 0.2s; }
        .option-card:nth-child(3) { transition-delay: 0.3s; }
        .option-card:nth-child(4) { transition-delay: 0.4s; }

        .option-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .option-card:hover::before {
          opacity: 1;
        }

        .option-card:hover {
          transform: translateY(-12px) scale(1.03);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25), 0 10px 25px rgba(139, 92, 246, 0.2);
          background: rgba(15, 12, 41, 0.8);
          border-color: rgba(139, 92, 246, 0.4);
        }

        .option-icon-wrapper {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(59, 130, 246, 0.2) 100%);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }

        .option-icon-wrapper::before {
          content: '';
          position: absolute;
          top: -3px;
          left: -3px;
          right: -3px;
          bottom: -3px;
          border-radius: 50%;
          z-index: -1;
          background: linear-gradient(135deg, #8b5cf6, #3b82f6, #ec4899);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .option-card:hover .option-icon-wrapper::before {
          opacity: 1;
        }

        .option-icon {
          font-size: 2.5rem;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
          transition: transform 0.3s ease;
        }

        .option-card:hover .option-icon {
          transform: scale(1.1);
        }

        .option-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 1rem;
          letter-spacing: -0.25px;
        }

        .option-description {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.95rem;
          line-height: 1.6;
          font-weight: 400;
        }

        .footer {
          background: rgba(15, 12, 41, 0.8);
          backdrop-filter: blur(20px);
          color: #c7d2fe;
          text-align: center;
          padding: 3rem;
          margin-top: 6rem;
          border-top: 1px solid rgba(139, 92, 246, 0.2);
          position: relative;
          z-index: 2;
        }

        .footer-text {
          font-size: 0.9rem;
          font-weight: 400;
          max-width: 1200px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.75rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
            padding: 0 1rem;
          }
          
          .header-content {
            padding: 1rem;
          }
          
          .logo {
            font-size: 1.5rem;
          }
          
          .cta-button {
            padding: 0.6rem 1.5rem;
            font-size: 0.9rem;
          }
          
          .options-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .option-card {
            padding: 2rem 1.5rem;
          }
          
          .hero {
            padding: 4rem 1rem 3rem;
          }
        }

        @media (max-width: 480px) {
          .hero {
            padding: 3rem 1rem 2rem;
          }
          
          .main-content {
            padding: 1rem;
          }
          
          .hero-title {
            font-size: 2.25rem;
          }
          
          .section-title {
            font-size: 1.75rem;
          }
        }
      `}</style>
      
      <main className="container">
        <div className="floating-shapes">
          <div className="shape"></div>
          <div className="shape"></div>
          <div className="shape"></div>
        </div>

        {/* Header */}
        <header className="header">
          <div className="header-content">
            <h1 className="logo">
              <span className="logo-icon">🔒</span>
              SecureLock
            </h1>
            <button 
              className="cta-button"
              onClick={() => router.push('/onboard')}
            >
              Get Started
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-badge">🚀 Trusted by 10,000+ Organizations</div>
          <h2 className="hero-title">
            Next-Gen <span>Locker Security</span>
          </h2>
          <p className="hero-subtitle">
            Revolutionary facial recognition technology meets intelligent access control. 
            Experience unparalleled security and convenience with SecureLock.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">99.9%</span>
              <span className="stat-label">Accuracy Rate</span>
            </div>
            <div className="stat">
              <span className="stat-number">&lt;0.5s</span>
              <span className="stat-label">Recognition Speed</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Security Monitoring</span>
            </div>
          </div>
        </section>

        {/* Main Options */}
        <section className="main-content">
          <h3 className="section-title">Access Options</h3>
          <div className="options-grid">
            {options.map((option, index) => (
              <div
                key={option.path}
                onClick={() => router.push(option.path)}
                className="option-card"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="option-icon-wrapper">
                  <span className="option-icon">{option.icon}</span>
                </div>
                <h3 className="option-title">
                  {option.label}
                </h3>
                <p className="option-description">{option.description}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          <p className="footer-text">
            © {new Date().getFullYear()} SecureLock Systems. All rights reserved. 
            Advanced security solutions for the digital age.
          </p>
        </footer>
      </main>
    </>
  );
}