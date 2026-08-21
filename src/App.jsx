import React, { useState, useEffect } from 'react';
import './App.css';

// Custom SVG Icons (Pure React, No External Icons Dependency Needed)
const DropletIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>
);

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function App() {
  const [theme, setTheme] = useState('light');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Sync theme with data attribute on HTML body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#about' },
    { label: 'Purification', href: '#process' },
    { label: 'Products', href: '#products' },
    { label: 'Green Policy', href: '#sustainability' },
    { label: 'Inquiry & Orders', href: '#contact' },
  ];

  const products = [
    {
      id: 1,
      title: 'Vintage Spring Pure (500ml)',
      desc: 'Pocket-sized natural hydration enriched with active mountain minerals.',
      size: '500 ml PET',
      pack: 'Box of 24 Units',
      badge: 'Bestseller',
      img: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 2,
      title: 'Aqua Vintage Reserve (1 Litre)',
      desc: 'Optimal 7.8 pH alkaline mineral water designed for whole-day hydration.',
      size: '1000 ml PET',
      pack: 'Box of 12 Units',
      badge: 'Popular',
      img: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 3,
      title: 'Artisan Glass Heritage (750ml)',
      desc: 'Premium dining glass edition designed for luxury hotels and dining tables.',
      size: '750 ml Glass',
      pack: 'Crate of 6 Bottles',
      badge: 'Fine Dining',
      img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 4,
      title: 'Sanitized Bulk Canister (20L)',
      desc: 'Multi-stage sanitized bulk dispenser units for daily home and office purity.',
      size: '20 Litre Canister',
      pack: 'Direct Dispenser',
      badge: 'Corporate & Home',
      img: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const purificationSteps = [
    {
      step: '01',
      title: 'Micro-Sand Filtration',
      desc: 'Removes visible suspended particles, organic contaminants, and turbidity.'
    },
    {
      step: '02',
      title: 'Dual Reverse Osmosis',
      desc: 'Specialized membranes filter unwanted chemical salts, heavy metals, and excess TDS.'
    },
    {
      step: '03',
      title: 'Mineral Balance Infusion',
      desc: 'Restores calculated ratios of essential Magnesium (Mg) and Potassium (K).'
    },
    {
      step: '04',
      title: 'UV Sterilization & Ozone',
      desc: 'Double-guard biological barrier assuring 100% microbiological safety.'
    }
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <div className="app-root">
      
      {/* 1. TOP HEADER & NAVIGATION */}
      <header className="site-header">
        <div className="container nav-wrapper">
          
          <a href="#home" className="brand-logo">
            <div className="logo-badge">
              <DropletIcon />
            </div>
            <div>
              <div className="brand-title">AQUA VINTAGE</div>
              <div className="brand-subtitle">Pure Heritage Water</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          {/* Controls: Theme Toggle & Order CTA */}
          <div className="header-controls">
            <button 
              onClick={toggleTheme} 
              className="theme-toggle-btn"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
              <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
            </button>

            <a href="#products" className="btn-primary header-btn">
              Order Online
            </a>

            <button 
              className="mobile-toggle" 
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle Menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="tag-badge">
              <span>✦</span> The Benchmark of Modern Bottling
            </div>
            <h1 className="hero-title">
              Timeless Purity, Crafted with <span className="text-gradient">Natural Balance.</span>
            </h1>
            <p className="hero-description">
              Aqua Vintage combines 10-stage scientific purification with restored natural minerals. Certified safe, pristine, and refreshing for homes, hospitality, and enterprises.
            </p>
            <div className="hero-actions">
              <a href="#products" className="btn-primary">Explore Products →</a>
              <a href="#process" className="btn-outline">How We Purify</a>
            </div>

            <div className="hero-stats">
              <div>
                <div className="stat-number">100%</div>
                <div className="stat-label">Contactless Bottling</div>
              </div>
              <div>
                <div className="stat-number">7.8 pH</div>
                <div className="stat-label">Natural Balance</div>
              </div>
              <div>
                <div className="stat-number">114+</div>
                <div className="stat-label">Safety Tests Passed</div>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=1000&q=80" 
              alt="Aqua Vintage Premium Bottle" 
              className="hero-img" 
            />
          </div>
        </div>
      </section>

      {/* 3. ABOUT / VALUE PROPOSITION */}
      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="tag-badge">The Philosophy</div>
            <h2 className="section-title">Why Choose Aqua Vintage?</h2>
            <p className="section-desc">
              Every drop is treated not as a commodity, but as essential life support enriched with the minerals your body naturally seeks.
            </p>
          </div>

          <div className="card-grid-3">
            <div className="feature-card">
              <div className="icon-box"><DropletIcon /></div>
              <h3 className="card-title">Untouched by Hands</h3>
              <p className="card-text">
                Fully automated, sterile capping and bottling lines ensure zero biological contamination from the spring source to your table.
              </p>
            </div>

            <div className="feature-card">
              <div className="icon-box"><DropletIcon /></div>
              <h3 className="card-title">Essential Electrolytes</h3>
              <p className="card-text">
                Enriched with calibrated ratios of Potassium and Magnesium to offer a crisp, refreshing palette and optimal hydration.
              </p>
            </div>

            <div className="feature-card">
              <div className="icon-box"><DropletIcon /></div>
              <h3 className="card-title">100% Food-Grade PET</h3>
              <p className="card-text">
                BPA-free bottles engineered with post-consumer recyclability in mind, minimizing environmental impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PURIFICATION PROCESS */}
      <section id="process" className="section">
        <div className="container">
          <div className="section-header">
            <div className="tag-badge">Quality Standards</div>
            <h2 className="section-title">Our 4-Stage Core Barrier</h2>
            <p className="section-desc">
              Tested over 114 times a day across microbiological, chemical, and physical quality parameters.
            </p>
          </div>

          <div className="card-grid-4">
            {purificationSteps.map((item) => (
              <div key={item.step} className="process-card">
                <div>
                  <div className="step-num">{item.step}</div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCTS CATALOG */}
      <section id="products" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="tag-badge">Our Collection</div>
            <h2 className="section-title">Bottled For Every Need</h2>
            <p className="section-desc">
              Available across grocery stores, fine-dining restaurants, corporate hubs, and residential supply chains.
            </p>
          </div>

          <div className="card-grid-4">
            {products.map((prod) => (
              <div key={prod.id} className="product-card">
                <div className="product-img-box">
                  <img src={prod.img} alt={prod.title} className="product-img" />
                  <span className="product-badge">{prod.badge}</span>
                </div>
                <div className="product-info">
                  <div>
                    <span className="product-size">{prod.size}</span>
                    <h3 className="card-title" style={{ marginTop: '6px' }}>{prod.title}</h3>
                    <p className="card-text">{prod.desc}</p>
                  </div>
                  <div className="product-footer">
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{prod.pack}</span>
                    <a href="#contact" style={{ color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'none', fontSize: '0.85rem' }}>
                      Inquire →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SUSTAINABILITY */}
      <section id="sustainability" className="section">
        <div className="container two-col-grid">
          <div>
            <div className="tag-badge">Eco Responsibility</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Giving Back More Than We Take</h2>
            <p className="section-desc" style={{ textAlign: 'left' }}>
              Aqua Vintage operates with a zero liquid discharge target and active rainwater harvesting reservoirs at all bottling plants.
            </p>

            <ul className="eco-list">
              <li className="eco-item">
                <CheckIcon />
                <div><strong>Water Positive:</strong> Recharging 2.5x more groundwater into aquifers through community harvesting.</div>
              </li>
              <li className="eco-item">
                <CheckIcon />
                <div><strong>40% Solar Powered:</strong> Capturing clean energy for all plant operations.</div>
              </li>
              <li className="eco-item">
                <CheckIcon />
                <div><strong>Circular Economy:</strong> Partnership with certified recyclers for 100% post-consumer bottle reclaim.</div>
              </li>
            </ul>
          </div>

          <div className="eco-metric-grid">
            <div className="eco-box">
              <div className="eco-stat">12M+</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Bottles Recycled</div>
            </div>
            <div className="eco-box">
              <div className="eco-stat">2.5x</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Groundwater Recharge</div>
            </div>
            <div className="eco-box">
              <div className="eco-stat">40%</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Solar Energy Used</div>
            </div>
            <div className="eco-box">
              <div className="eco-stat">0%</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>BPA or Phthalates</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT & BULK INQUIRIES */}
      <section id="contact" className="section section-alt">
        <div className="container two-col-grid">
          <div>
            <div className="tag-badge">Get In Touch</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>Bulk Orders & Dealerships</h2>
            <p className="section-desc" style={{ textAlign: 'left' }}>
              Interested in becoming an authorized distributor, or scheduling recurring office supplies? Send us an inquiry.
            </p>

            <div className="contact-meta">
              <div className="meta-row">
                <div className="icon-box" style={{ marginBottom: 0 }}>📍</div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Bottling Headquarters</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>Industrial Zone, Sector 8, Aqua Springs Corridor</div>
                </div>
              </div>

              <div className="meta-row">
                <div className="icon-box" style={{ marginBottom: 0 }}>📞</div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Customer & Order Helpline</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>+91 (800) 123-AQUA (2782)</div>
                </div>
              </div>

              <div className="meta-row">
                <div className="icon-box" style={{ marginBottom: 0 }}>✉️</div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Official Email</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>support@aquavintage.com</div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-box">
            {formSubmitted ? (
              <div style={{ textAlign: 'center', padding: '30px 0' }}>
                <h3 style={{ color: 'var(--brand-text)', marginBottom: '8px' }}>✓ Inquiry Dispatched</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Thank you. Our distribution desk will review your requirements and respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label>Your Name / Business Name</label>
                  <input required type="text" placeholder="John Doe / Blue Ocean Resorts" className="form-input" />
                </div>

                <div className="form-group">
                  <label>Contact Phone Number</label>
                  <input required type="tel" placeholder="+91 98765 43210" className="form-input" />
                </div>

                <div className="form-group">
                  <label>Requirement Type</label>
                  <select className="form-select">
                    <option>Retail Distributorship / Dealership</option>
                    <option>Corporate Office Regular Supply</option>
                    <option>Hotel / Fine Dining Supply</option>
                    <option>Large Event Bulk Casing</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Estimated Monthly Requirement</label>
                  <textarea rows="3" placeholder="Number of crates / 20L jars required monthly..." className="form-textarea" />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Submit Requirement
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="site-footer">
        <div className="container footer-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="logo-badge" style={{ width: '32px', height: '32px' }}><DropletIcon /></div>
            <span style={{ fontWeight: 800 }}>AQUA VINTAGE BEVERAGES LTD.</span>
          </div>

          <ul className="footer-links">
            <li><a href="#about">Story</a></li>
            <li><a href="#process">Purification</a></li>
            <li><a href="#products">Catalog</a></li>
            <li><a href="#sustainability">Environment</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Aqua Vintage Ltd. All rights reserved. | Designed & Developed by Akshay Sharma.
          </div>
        </div>
      </footer>

    </div>
  );
}