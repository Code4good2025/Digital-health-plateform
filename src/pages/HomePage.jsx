import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

export default function HomePage() {
  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header flex items-center justify-between px-6 py-4">
        <div className="header-content">
          <h1 className="logo-text">🏥 Digital Health Platform</h1>
          <p className="tagline">
            Secure, Integrated Healthcare for Sierra Leone
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h2>Transforming Healthcare Delivery</h2>
          <p>
            Empower clinics, connect patients, and improve outcomes with our
            integrated digital health solution.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary">
              Get Started - Sign Up
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Platform Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Patient Management</h3>
            <p>
              Digitize patient records, manage profiles, and track medical
              history securely.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Appointment Scheduling</h3>
            <p>
              Easy booking, confirmation, and automatic SMS reminders for
              patients.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📹</div>
            <h3>Telemedicine</h3>
            <p>
              Connect patients with clinicians via secure video and audio
              consultations.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💊</div>
            <h3>Drug Verification</h3>
            <p>
              QR-based authentication to verify drug authenticity and prevent
              counterfeits.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile-First Design</h3>
            <p>
              Works seamlessly on low-bandwidth networks and affordable Android
              devices.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics & Reports</h3>
            <p>
              Real-time dashboards and insights for clinic operations and public
              health monitoring.
            </p>
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="roles-section">
        <h2>Who We Serve</h2>
        <div className="roles-grid">
          <div className="role-card">
            <div className="role-icon">👨‍⚕️</div>
            <h3>Clinicians</h3>
            <p>
              Doctors, nurses, and pharmacists manage patient care, create
              digital records, and access telemedicine tools.
            </p>
          </div>
          <div className="role-card">
            <div className="role-icon">🏨</div>
            <h3>Clinic Admins</h3>
            <p>
              Manage clinic operations, staff, patient queues, drug inventory,
              and generate performance reports.
            </p>
          </div>
          <div className="role-card">
            <div className="role-icon">👤</div>
            <h3>Patients</h3>
            <p>
              Book appointments, view medical records, receive SMS reminders,
              and connect with healthcare providers.
            </p>
          </div>
          <div className="role-card">
            <div className="role-icon">🏛️</div>
            <h3>Ministry / NGOs</h3>
            <p>
              Monitor national health metrics, analyze clinic network
              performance, and track public health indicators.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <h2>Why Choose DHP?</h2>
        <div className="benefits-list">
          <div className="benefit-item">
            <span className="benefit-icon">✓</span>
            <div className="benefit-text">
              <h4>Secure & Compliant</h4>
              <p>
                End-to-end encryption, HIPAA-aligned data handling, and audit
                trails for healthcare privacy.
              </p>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">✓</span>
            <div className="benefit-text">
              <h4>Offline-Ready</h4>
              <p>
                Works offline with automatic sync when connectivity returns —
                ideal for rural areas.
              </p>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">✓</span>
            <div className="benefit-text">
              <h4>Cost-Effective</h4>
              <p>
                Optimized for low-bandwidth networks and runs on affordable
                devices.
              </p>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">✓</span>
            <div className="benefit-text">
              <h4>Localized & Scalable</h4>
              <p>
                Built for Sierra Leone healthcare context; easily adapted for
                other regions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>
          Log in to your dashboard and begin transforming your healthcare
          delivery.
        </p>
        <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
      </section>

      {/* Footer */}
      {/* Download Section */}
      <section className="download-section">
        <div className="download-content">
          <h2>Get Started Today</h2>
          <p>Download the Digital Health Platform app and start improving healthcare delivery in your clinic.</p>
          <Link
            to="/download"
            className="btn btn-sm"
            style={{ backgroundColor: "#ffae00ff", color: "white", fontSize: "16px", padding: "12px 32px" }}>
            Download App
          </Link>
        </div>
      </section>

      <footer className="home-footer">
        <p>
          &copy; 2025 Digital Health Platform. Built for Sierra Leone. All
          rights reserved.
        </p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#contact">Contact Us</a>
        </div>
      </footer>
    </div>
  );
}
