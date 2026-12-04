import React, { useState, useEffect, useRef } from 'react';
import './App.css';

/* =========================================================
   CUSTOM SVG GRAPHICS & OPTICAL REFRACTION LENS
   ========================================================= */
const DropletLogoIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  </svg>
);

/* Morphs from Hamburger (3 lines) -> Upright Bottle -> Horizontal Fallen Bottle */
const MobileBottleMorphIcon = ({ stage }) => {
  if (stage === 'idle') {
    return (
      <svg className="bottle-morph-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="4" y1="7" x2="20" y2="7" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="17" x2="20" y2="17" />
      </svg>
    );
  }
  return (
    <svg className="bottle-morph-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9.5" y="2" width="5" height="2.5" rx="0.8" fill="currentColor" />
      <path d="M10 4.5v2l-2.5 2.5v11a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2V9L14 6.5v-2" />
      <path d="M7.5 13c1.5-1 3 1 4.5 0s3 1 4.5 0v7a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-7z" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
};

/* Dropped / Fallen Bottle Close Icon inside the Open Mobile Menu */
const DroppedBottleCloseIcon = () => (
  <svg width="34" height="22" viewBox="0 0 38 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="9.5" width="3" height="5" rx="0.8" fill="currentColor" />
    <path d="M5 10h2.5l2.5-2.5h12a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H10L7.5 14H5" />
    <ellipse cx="29" cy="18" rx="6" ry="2.2" fill="currentColor" fillOpacity="0.45" stroke="none" />
  </svg>
);

/* Pure Water Droplet Spirit */
const WaterSpiritDroplet = () => (
  <svg width="30" height="30" viewBox="0 0 64 64" fill="none" className="spirit-droplet-core">
    <defs>
      <radialGradient id="pureWaterSpirit" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#f0f9ff" />
        <stop offset="48%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0284c7" />
      </radialGradient>
    </defs>
    <path
      d="M32 5C32 5 11 27 11 41C11 52.598 20.402 61 32 61C43.598 61 53 52.598 53 41C53 27 32 5 32 5Z"
      fill="url(#pureWaterSpirit)"
    />
    <ellipse cx="22" cy="33" rx="3.2" ry="7" transform="rotate(-20 22 33)" fill="white" fillOpacity="0.8" />
    <circle cx="26" cy="44" r="1.8" fill="white" fillOpacity="0.55" />
  </svg>
);

const WaveDivider = ({ flip = false }) => (
  <div className="wave-divider" style={{ transform: flip ? 'rotate(180deg)' : 'none' }}>
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path
        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.34,195.89,103.5,241.5,92.39,280.19,70.25,321.39,56.44Z"
        className="wave-fill-secondary"
      />
    </svg>
  </div>
);

/* Reusable Ambient Bubble Field (Visible in Both Light & Dark Mode) */
const BubbleField = ({ count = 6 }) => {
  const presets = [
    { left: '8%', size: '18px', duration: '9s', delay: '0s' },
    { left: '21%', size: '12px', duration: '12s', delay: '2s' },
    { left: '36%', size: '24px', duration: '11s', delay: '4s' },
    { left: '54%', size: '15px', duration: '8.5s', delay: '1s' },
    { left: '71%', size: '20px', duration: '13s', delay: '3s' },
    { left: '87%', size: '16px', duration: '10s', delay: '5s' },
  ];
  return (
    <div className="bubbles-layer" aria-hidden="true">
      {presets.slice(0, count).map((b, idx) => (
        <span
          key={idx}
          className="bubble"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
};

/* Reusable Falling Water Drop + Expanding Pool Ripples */
const DropRipplePool = ({ drops = [{ left: '16%', delay: '0s' }, { left: '82%', delay: '2.2s' }] }) => (
  <div className="drop-ripple-environment" aria-hidden="true">
    <div className="standing-water-pool" />
    {drops.map((d, idx) => (
      <div key={idx} className="drip-unit" style={{ left: d.left }}>
        <div className="falling-drop" style={{ animationDelay: d.delay }} />
        <div className="ripple-ring-1" style={{ animationDelay: d.delay }} />
        <div className="ripple-ring-2" style={{ animationDelay: `calc(${d.delay} + 0.35s)` }} />
      </div>
    ))}
  </div>
);

/* Individual Word Optical Convex Refraction: Magnifies & bends outward like a water drop on paper */
const RefractedWord = ({ word, spiritPos }) => {
  const wordRef = useRef(null);
  const [lensStyle, setLensStyle] = useState(null);

  useEffect(() => {
    if (!wordRef.current) return;
    const rect = wordRef.current.getBoundingClientRect();
    const wordCenterX = rect.left + rect.width / 2;
    const wordCenterY = rect.top + rect.height / 2;

    const dx = wordCenterX - spiritPos.x;
    const dy = wordCenterY - spiritPos.y;
    const dist = Math.hypot(dx, dy);
    const radius = 58;

    if (dist < radius) {
      const intensity = 1 - dist / radius;
      const scale = 1 + intensity * 0.2;
      const bendX = (dx / radius) * intensity * 4;
      const bendY = (dy / radius) * intensity * 4;

      setLensStyle({
        transform: `translate(${bendX.toFixed(1)}px, ${bendY.toFixed(1)}px) scale(${scale.toFixed(3)})`,
        color: 'var(--brand-primary)',
        textShadow: '0 2px 8px rgba(2, 132, 199, 0.25)',
      });
    } else if (lensStyle !== null) {
      setLensStyle(null);
    }
  }, [spiritPos]);

  return (
    <span ref={wordRef} className="refracted-word" style={lensStyle || undefined}>
      {word}
    </span>
  );
};

/* Splits text into words so only letters inside the droplet radius refract */
const WetReactiveText = ({ children, spiritPos, className = '', as: Tag = 'span' }) => {
  if (typeof children !== 'string') {
    return <Tag className={className}>{children}</Tag>;
  }

  const words = children.split(' ');

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <RefractedWord word={word} spiritPos={spiritPos} />
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
};

export default function App() {
  const [theme, setTheme] = useState('light');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Mobile Menu Sequence: 'idle' -> 'bottle' -> 'fallen' (spills horizontally) -> 'flooded' (blurry sheet flows down)
  const [mobileStage, setMobileStage] = useState('idle');

  // Desktop Navbar Unified Wave Morph Target
  const [wavePeakPercent, setWavePeakPercent] = useState(null);
  const navBarRef = useRef(null);

  // Smooth Cursor-Following Water Droplet + Optical Refraction Lens
  const spiritRef = useRef(null);
  const initialX = typeof window !== 'undefined' ? window.innerWidth / 2 : 240;
  const targetMouse = useRef({ x: initialX, y: 240 });
  const currentPos = useRef({ x: initialX, y: 240 });
  const [spiritCoords, setSpiritCoords] = useState({ x: initialX, y: 240 });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handlePointerMove = (e) => {
      targetMouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    let frameId;
    let tick = 0;

    const animateDroplet = () => {
      const dx = targetMouse.current.x - currentPos.current.x;
      const dy = targetMouse.current.y - currentPos.current.y;

      currentPos.current.x += dx * 0.14;
      currentPos.current.y += dy * 0.14;

      const tilt = Math.max(-20, Math.min(20, dx * 0.35));

      if (spiritRef.current) {
        spiritRef.current.style.transform = `translate3d(${currentPos.current.x - 48}px, ${currentPos.current.y - 48}px, 0) rotate(${tilt}deg)`;
      }

      tick++;
      if (tick % 3 === 0) {
        setSpiritCoords({ x: currentPos.current.x, y: currentPos.current.y });
      }

      frameId = requestAnimationFrame(animateDroplet);
    };

    frameId = requestAnimationFrame(animateDroplet);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handlePointerMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileStage === 'flooded' ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileStage]);

  // Mobile Menu Sequence: Bottle -> Falls Horizontally (-90deg) -> Spills Puddle -> Frosted Water Sheet Flows Down
  const openMobileBottleMenu = () => {
    if (mobileStage !== 'idle') return;
    setMobileStage('bottle');
    setTimeout(() => {
      setMobileStage('fallen');
    }, 160);
    setTimeout(() => {
      setMobileStage('flooded');
    }, 480);
  };

  const closeMobileBottleMenu = () => {
    setMobileStage('idle');
  };

  const handleNavHover = (e) => {
    if (!navBarRef.current) return;
    const navRect = navBarRef.current.getBoundingClientRect();
    const itemRect = e.currentTarget.getBoundingClientRect();
    const centerPct = ((itemRect.left - navRect.left + itemRect.width / 2) / navRect.width) * 100;
    setWavePeakPercent(Math.max(8, Math.min(92, centerPct)));
  };

  const getUnifiedNavWavePath = () => {
    if (wavePeakPercent === null) {
      return 'M 0 46 Q 25 36, 50 46 T 100 46 L 100 100 L 0 100 Z';
    }
    const p = wavePeakPercent;
    const leftMid = p * 0.5;
    const rightMid = p + (100 - p) * 0.5;
    return `M 0 54 Q ${leftMid} 58, ${p} 14 Q ${rightMid} 58, 100 54 L 100 100 L 0 100 Z`;
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#about' },
    { label: 'Purification', href: '#process' },
    { label: 'Products', href: '#products' },
    { label: 'Green Policy', href: '#sustainability' },
    { label: 'Inquiry', href: '#contact' },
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
      desc: 'Removes visible suspended particles, organic contaminants, and turbidity.',
      purity: '25%',
    },
    {
      step: '02',
      title: 'Dual Reverse Osmosis',
      desc: 'Specialized membranes filter unwanted chemical salts, heavy metals, and excess TDS.',
      purity: '55%',
    },
    {
      step: '03',
      title: 'Mineral Balance Infusion',
      desc: 'Restores calculated ratios of essential Magnesium (Mg) and Potassium (K).',
      purity: '80%',
    },
    {
      step: '04',
      title: 'UV Sterilization & Ozone',
      desc: 'Double-guard biological barrier assuring 100% microbiological safety.',
      purity: '100%',
    },
  ];

  return (
    <div className="app-root">
      {/* Inline SVG Spherical Lens Displacement Filter (Inline style prevents Netlify CSS minifier stripping) */}
      <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
        <defs>
          <filter id="waterDropRefract" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="1" seed="3" result="ripple" />
            <feDisplacementMap in="SourceGraphic" in2="ripple" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* CURSOR-FOLLOWING WATER DROPLET WITH CONVEX REFRACTION LENS */}
      <div ref={spiritRef} className="cursor-water-spirit" aria-hidden="true">
        <div
          className="water-refraction-lens"
          style={{
            backdropFilter: 'url(#waterDropRefract) brightness(1.06) contrast(1.1)',
            WebkitBackdropFilter: 'brightness(1.06) contrast(1.1)',
          }}
        />
        <WaterSpiritDroplet />
      </div>

      {/* 1. UNIFIED MORPHING WAVE NAVIGATION HEADER */}
      <header
        ref={navBarRef}
        className="site-header"
        onMouseLeave={() => setWavePeakPercent(null)}
      >
        <div className="nav-water-canvas" aria-hidden="true">
          <div className="nav-ambient-back-wave">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path
                d="M0,40 C300,90 600,0 900,45 C1050,65 1150,25 1200,40 L1200,120 L0,120 Z"
                fill="var(--nav-water-back)"
              />
            </svg>
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path
                d="M0,40 C300,90 600,0 900,45 C1050,65 1150,25 1200,40 L1200,120 L0,120 Z"
                fill="var(--nav-water-back)"
              />
            </svg>
          </div>

          <svg
            className="nav-unified-front-wave"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d={getUnifiedNavWavePath()} fill="var(--nav-water-front)" />
          </svg>
        </div>

        <div className="container nav-wrapper">
          <a href="#home" className="brand-logo" onMouseEnter={handleNavHover}>
            <div className="logo-badge">
              <DropletLogoIcon />
            </div>
            <div>
              <div className="brand-title">AQUA VINTAGE</div>
              <div className="brand-subtitle">Pure Heritage Water</div>
            </div>
          </a>

          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.label} onMouseEnter={handleNavHover}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className="header-controls">
            <button
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              onMouseEnter={handleNavHover}
              className="theme-toggle-btn"
              aria-label="Toggle Theme"
            >
              <span>{theme === 'light' ? '🌙 Dark' : '☀️ Light'}</span>
            </button>

            <a
              href="#products"
              className="btn-primary header-btn"
              onMouseEnter={handleNavHover}
            >
              Order Online
            </a>

            {/* Mobile Hamburger -> Upright Bottle -> Horizontal Fallen Bottle */}
            <button
              className={`mobile-bottle-btn ${mobileStage === 'fallen' || mobileStage === 'flooded' ? 'fallen' : ''}`}
              onClick={openMobileBottleMenu}
              aria-label="Open Water Menu"
            >
              <MobileBottleMorphIcon stage={mobileStage} />
              {mobileStage === 'fallen' && <span className="horizontal-water-puddle" />}
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN FROSTED BLURRY WATER FLOW OVERLAY WITH DROPPED BOTTLE CLOSE */}
      <div className={`mobile-water-flood-overlay ${mobileStage === 'flooded' ? 'open' : ''}`}>
        <button
          className="dropped-bottle-close-btn"
          onClick={closeMobileBottleMenu}
          aria-label="Close Menu"
        >
          <DroppedBottleCloseIcon />
          <span>✕</span>
        </button>

        <ul className="flood-menu-list">
          {navLinks.map((link, idx) => (
            <li
              key={link.label}
              className="flood-menu-item"
              style={{ transitionDelay: mobileStage === 'flooded' ? `${0.16 + idx * 0.06}s` : '0s' }}
            >
              <a href={link.href} onClick={closeMobileBottleMenu}>
                💧 {link.label}
              </a>
            </li>
          ))}
          <li
            className="flood-menu-item"
            style={{ transitionDelay: mobileStage === 'flooded' ? '0.54s' : '0s', marginTop: '8px' }}
          >
            <a
              href="#products"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={closeMobileBottleMenu}
            >
              Order Aqua Vintage
            </a>
          </li>
        </ul>
      </div>

      {/* 2. HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-caustics-bg" aria-hidden="true" />
        <BubbleField count={6} />

        <div className="container hero-grid">
          <div>
            <div className="tag-badge">✦ The Benchmark of Modern Bottling</div>
            <h1 className="hero-title">
              <WetReactiveText spiritPos={spiritCoords}>Timeless Purity, Crafted with</WetReactiveText>{' '}
              <span className="text-gradient">Natural Balance.</span>
            </h1>
            <p className="hero-description">
              <WetReactiveText spiritPos={spiritCoords}>
                Aqua Vintage combines 10-stage scientific purification with restored natural minerals. Certified safe, pristine, and refreshing for homes, hospitality, and enterprises.
              </WetReactiveText>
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

      <WaveDivider />

      {/* 3. ABOUT SECTION */}
      <section id="about" className="section section-alt">
        <DropRipplePool drops={[{ left: '14%', delay: '0s' }, { left: '86%', delay: '2.1s' }]} />

        <div className="container">
          <div className="section-header">
            <div className="tag-badge">The Philosophy</div>
            <h2 className="section-title">
              <WetReactiveText spiritPos={spiritCoords}>Why Choose Aqua Vintage?</WetReactiveText>
            </h2>
            <p className="section-desc">
              <WetReactiveText spiritPos={spiritCoords}>
                Every drop is treated not as a commodity, but as essential life support enriched with the minerals your body naturally seeks.
              </WetReactiveText>
            </p>
          </div>

          <div className="card-grid-3">
            <div className="feature-card">
              <div className="icon-box"><DropletLogoIcon /></div>
              <h3 className="card-title">Untouched by Hands</h3>
              <p className="card-text">
                Fully automated, sterile capping and bottling lines ensure zero biological contamination from the spring source to your table.
              </p>
            </div>

            <div className="feature-card">
              <div className="icon-box"><DropletLogoIcon /></div>
              <h3 className="card-title">Essential Electrolytes</h3>
              <p className="card-text">
                Enriched with calibrated ratios of Potassium and Magnesium to offer a crisp, refreshing palette and optimal hydration.
              </p>
            </div>

            <div className="feature-card">
              <div className="icon-box"><DropletLogoIcon /></div>
              <h3 className="card-title">100% Food-Grade PET</h3>
              <p className="card-text">
                BPA-free bottles engineered with post-consumer recyclability in mind, minimizing environmental impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider flip={true} />

      {/* 4. PURIFICATION PROCESS */}
      <section id="process" className="section">
        <BubbleField count={5} />

        <div className="container">
          <div className="section-header">
            <div className="tag-badge">Quality Standards</div>
            <h2 className="section-title">
              <WetReactiveText spiritPos={spiritCoords}>Our 4-Stage Core Barrier</WetReactiveText>
            </h2>
            <p className="section-desc">
              <WetReactiveText spiritPos={spiritCoords}>
                Tested over 114 times a day across microbiological, chemical, and physical quality parameters.
              </WetReactiveText>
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
                <div className="filter-water-bar" title={`Purity Stage: ${item.purity}`}>
                  <div className="filter-water-fill" style={{ width: item.purity }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* 5. PRODUCTS CATALOG */}
      <section id="products" className="section section-alt">
        <DropRipplePool drops={[{ left: '22%', delay: '0.8s' }, { left: '78%', delay: '3s' }]} />

        <div className="container">
          <div className="section-header">
            <div className="tag-badge">Our Collection</div>
            <h2 className="section-title">
              <WetReactiveText spiritPos={spiritCoords}>Bottled For Every Need</WetReactiveText>
            </h2>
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

      <WaveDivider flip={true} />

      {/* 6. SUSTAINABILITY */}
      <section id="sustainability" className="section">
        <BubbleField count={6} />

        <div className="container two-col-grid">
          <div>
            <div className="tag-badge">Eco Responsibility</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              <WetReactiveText spiritPos={spiritCoords}>Giving Back More Than We Take</WetReactiveText>
            </h2>
            <p className="section-desc" style={{ textAlign: 'left' }}>
              Aqua Vintage operates with a zero liquid discharge target and active rainwater harvesting reservoirs at all bottling plants.
            </p>

            <ul className="eco-list">
              <li className="eco-item">
                <span>💧</span>
                <div><strong>Water Positive:</strong> Recharging 2.5x more groundwater into aquifers through community harvesting.</div>
              </li>
              <li className="eco-item">
                <span>☀️</span>
                <div><strong>40% Solar Powered:</strong> Capturing clean energy for all plant operations.</div>
              </li>
              <li className="eco-item">
                <span>♻️</span>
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

      <WaveDivider />

      {/* 7. CONTACT & BULK INQUIRIES */}
      <section id="contact" className="section section-alt">
        <DropRipplePool drops={[{ left: '12%', delay: '1.2s' }, { left: '90%', delay: '3.4s' }]} />

        <div className="container two-col-grid">
          <div>
            <div className="tag-badge">Get In Touch</div>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              <WetReactiveText spiritPos={spiritCoords}>Bulk Orders & Dealerships</WetReactiveText>
            </h2>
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
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSubmitted(true);
                  setTimeout(() => setFormSubmitted(false), 5000);
                }}
              >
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
            <div className="logo-badge" style={{ width: '32px', height: '32px' }}><DropletLogoIcon /></div>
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
            © {new Date().getFullYear()} Aqua Vintage Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}