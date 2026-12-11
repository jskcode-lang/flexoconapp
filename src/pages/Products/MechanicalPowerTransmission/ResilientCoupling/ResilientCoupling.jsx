import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaCog,
  FaCheckCircle,
  FaChevronRight,
  FaTimes,
  FaSearchPlus,
  FaPhoneAlt,
  FaFileDownload,
  FaQuoteLeft,
  FaArrowRight,
  FaShieldAlt,
  FaSyncAlt,
  FaBolt,
  FaTachometerAlt,
  FaClock,
  FaCubes,
  FaCompressArrowsAlt,
  FaIndustry,
  FaFan,
  FaOilCan,
  FaWater,
  FaTools,
  FaAward,
  FaStar,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import "./ResilientCoupling.css";

const BASE = import.meta.env.BASE_URL || "/flexconapp";

// ─── InView ────────────────────────────────────────────────────
const useInView = (opts = {}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12, ...opts },
    );
    obs.observe(el);
    return () => obs.disconnect();
  });
  return [ref, visible];
};

// ─── Reveal ────────────────────────────────────────────────────
const Reveal = ({ children, dir = "up", delay = 0, className = "" }) => {
  const [ref, vis] = useInView();
  const d = {
    up: "rc__reveal--up",
    down: "rc__reveal--down",
    left: "rc__reveal--left",
    right: "rc__reveal--right",
    none: "rc__reveal--none",
  };
  return (
    <div
      ref={ref}
      className={`rc__reveal ${d[dir]} ${vis ? "rc__reveal--visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ─── Constants & Data ──────────────────────────────────────────
const HERO_IMG = BASE + "assets/resilient_coupling.png";

const coreParts = [
  {
    icon: <FaCog />,
    label: "Two Hubs",
    desc: "Precision-machined hubs for secure shaft connection and reliable torque transfer.",
  },
  {
    icon: <FaSyncAlt />,
    label: "Grid Spring",
    desc: "Specially designed spring element providing variable flexibility and 80% shock damping.",
  },
  {
    icon: <FaShieldAlt />,
    label: "Protective Cover",
    desc: "Prevents spring fly-off from centrifugal force and retains grease lubrication.",
  },
];

const features = [
  {
    icon: <FaCubes />,
    title: "All Metal Construction",
    text: "No fast wearing-out components — built entirely from metal for maximum durability.",
  },
  {
    icon: <FaSyncAlt />,
    title: "Torsionally Flexible",
    text: "Transmits full torque with dampened vibration and reduced peak loads.",
  },
  {
    icon: <FaCompressArrowsAlt />,
    title: "Misalignment Accommodation",
    text: "Absorbs angular, parallel, and axial misalignment between rotating shafts.",
  },
  {
    icon: <FaBolt />,
    title: "80% Shock Damping",
    text: "Grid spring dampens high shock loads up to 80% — ideal for severe impact drives.",
  },
  {
    icon: <FaTachometerAlt />,
    title: "High Power Ratings",
    text: "Designed for high torque and power with ratings for demanding applications.",
  },
  {
    icon: <FaTools />,
    title: "Easy Assembly",
    text: "Versatile design allows quick assembly and maintenance with minimal downtime.",
  },
  {
    icon: <FaClock />,
    title: "Very Low Downtime",
    text: "Interchangeable components ensure rapid servicing and minimal production loss.",
  },
  {
    icon: <FaAward />,
    title: "Longer Service Life",
    text: "All-metal construction ensures extended life even in the harshest conditions.",
  },
];

const couplingTypes = [
  {
    name: "Standard — Vertically Split Cover",
    desc: "Most common — vertically split cover for easy inspection and spring access.",
    tag: "Standard",
  },
  {
    name: "Standard — Axially Split Cover",
    desc: "Axially split cover allowing maintenance without disturbing shaft alignment.",
    tag: "Standard",
  },
  {
    name: "Flanged — Vertically Split Cover",
    desc: "Flanged hub design with vertically split cover for bolted flange connections.",
    tag: "Flanged",
  },
  {
    name: "Flanged — Axially Split Cover",
    desc: "Flanged hubs with axially removable cover for maximum convenience.",
    tag: "Flanged",
  },
  {
    name: "Brake Drum Coupling",
    desc: "Integrated brake drum hub for coupling and braking in a single assembly.",
    tag: "Special",
  },
  {
    name: "Spacer Type Coupling",
    desc: "Extended spacer for applications requiring shaft separation for seal maintenance.",
    tag: "Special",
  },
];

const faqData = [
  {
    q: "What makes the Grid Spring element special?",
    a: "The grid spring provides variable flexibility — its resiliency changes with load — combined with exceptional damping that absorbs up to 80% of shock loads, protecting connected equipment.",
  },
  {
    q: "What misalignments can it handle?",
    a: "The coupling accommodates angular, parallel (offset), and axial misalignment that occurs between independently supported rotating shafts, all within allowable limits.",
  },
  {
    q: "Why is all-metal construction advantageous?",
    a: "No rubber or plastic parts that wear out. Higher temperature tolerance, consistent performance over time, and significantly longer service life in harsh environments.",
  },
  {
    q: "Can custom bore and keyway be made?",
    a: "Yes, we manufacture couplings with custom bore diameters, keyway sizes, and configurations as per your exact shaft and application requirements.",
  },
  {
    q: "What is the typical service life?",
    a: "With proper installation and lubrication, grid spring couplings can last 10-20+ years depending on conditions, significantly outlasting elastomeric alternatives.",
  },
];

const applications = [
  { title: "Pumps & Compressors", icon: <FaFan /> },
  { title: "Conveyors & Crushers", icon: <FaCubes /> },
  { title: "Fans & Blowers", icon: <FaSyncAlt /> },
  { title: "Steel Rolling Mills", icon: <FaIndustry /> },
  { title: "Paper & Textile Mills", icon: <FaCog /> },
  { title: "Mining Equipment", icon: <FaTools /> },
  { title: "Marine Drives", icon: <FaWater /> },
  { title: "Oil & Gas", icon: <FaOilCan /> },
  { title: "Cement & Sugar Plants", icon: <FaIndustry /> },
  { title: "Power Generation", icon: <FaBolt /> },
];

const specifications = [
  { label: "Construction", value: "All Metal — No Elastomeric Elements" },
  { label: "Main Components", value: "Two Hubs, Grid Spring, Cover" },
  { label: "Spring Material", value: "Alloy Steel, Heat Treated" },
  { label: "Hub Material", value: "EN8 / EN9 / Alloy Steel / SG Iron" },
  { label: "Cover Material", value: "Cast Iron / Fabricated Steel" },
  { label: "Shock Absorption", value: "Up to 80% Damping" },
  { label: "Angular Misalignment", value: "Up to ±½°" },
  { label: "Parallel Misalignment", value: "As per coupling size" },
  { label: "Axial Misalignment", value: "As per coupling size" },
  { label: "Speed Range", value: "Up to 3600 RPM (size dependent)" },
  { label: "Lubrication", value: "Grease Packed, Sealed Cover" },
  { label: "Balancing", value: "Static / Dynamic as required" },
];

const whyUs = [
  "All metal — no wearing elastomeric parts",
  "80% shock load damping capability",
  "Angular, parallel & axial misalignment absorption",
  "Full torque with vibration dampening",
  "Versatile design with interchangeable parts",
  "Easy assembly — minimal downtime",
  "Longer service life in harsh environments",
  "Custom bore and keyway as per requirement",
  "25+ years manufacturing expertise",
  "ISO 9001:2008 certified quality",
];

const gallery = [
  {
    src: BASE + "/assets/images/rc-1.jpg",
    title: "Grid Spring Resilient Coupling",
  },
  {
    src: BASE + "/assets/images/rc-2.jpg",
    title: "Vertically Split Cover Type",
  },
  {
    src: BASE + "/assets/images/rc-3.jpg",
    title: "Grid Spring Element Detail",
  },
  {
    src: BASE + "/assets/images/rc-4.jpg",
    title: "Flanged Resilient Coupling",
  },
  { src: BASE + "/assets/images/rc-5.jpg", title: "Brake Drum Coupling" },
  { src: BASE + "/assets/images/rc-6.jpg", title: "Spacer Type Configuration" },
];

// ─── Component ─────────────────────────────────────────────────
const ResilientCoupling = () => {
  const [lb, setLb] = useState({ open: false, idx: 0 });
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    document.body.style.overflow = lb.open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lb.open]);

  useEffect(() => {
    const hk = (e) => {
      if (!lb.open) return;
      if (e.key === "Escape") setLb({ open: false, idx: 0 });
      if (e.key === "ArrowRight")
        setLb((p) => ({ ...p, idx: (p.idx + 1) % gallery.length }));
      if (e.key === "ArrowLeft")
        setLb((p) => ({
          ...p,
          idx: (p.idx - 1 + gallery.length) % gallery.length,
        }));
    };
    window.addEventListener("keydown", hk);
    return () => window.removeEventListener("keydown", hk);
  }, [lb.open]);

  return (
    <div className="rc">
      {/* ═══ HERO ═══ */}
      <section className="rc__hero">
        <div
          className="rc__hero-background"
          style={{
            backgroundImage: `url("${BASE}/assets/images/pbtc/pbtc-hero.jpg")`,
          }}
        />
        <div className="rc__hero-overlay" />

        <div className="rc__hero-container">
          <div className="rc__hero-grid">
            {/* Left: Text */}
            <div className="rc__hero-content">
              <nav
                className="rc__breadcrumb rc__hero-animate rc__hero-animate--1"
                aria-label="Breadcrumb"
              >
                <Link to="/products">Products</Link>
                <FaChevronRight />
                <Link to="/products">Mechanical Power Transmission</Link>
                <FaChevronRight />
                <span>Resilient Coupling</span>
              </nav>

              <span className="rc__hero-eyebrow rc__hero-animate rc__hero-animate--2">
                High Shock Load Protection
              </span>

              <h1 className="rc__hero-title rc__hero-animate rc__hero-animate--3">
                Flexocon Grid Spring
                <span>Resilient Coupling</span>
              </h1>

              <p className="rc__hero-description rc__hero-animate rc__hero-animate--4">
                All-metal construction with grid spring element providing{" "}
                <strong>up to 80% shock load damping</strong>. Angular, parallel
                &amp; axial misalignment compensation for high-impact industrial
                drives.
              </p>

              <div className="rc__hero-actions rc__hero-animate rc__hero-animate--5">
                <Link to="/contact" className="rc__btn rc__btn--primary">
                  <FaPhoneAlt />
                  Request a Quote
                </Link>
                <a
                  href={BASE + "/assets/brochure/brochure.pdf"}
                  download
                  className="rc__btn rc__btn--outline"
                >
                  <FaFileDownload />
                  Download Brochure
                </a>
              </div>

              <div className="rc__hero-chips rc__hero-animate rc__hero-animate--6">
                <div className="rc__hero-chip">
                  <FaBolt /> 80% Shock Damping
                </div>
                <div className="rc__hero-chip">
                  <FaCubes /> All Metal
                </div>
                <div className="rc__hero-chip">
                  <FaCompressArrowsAlt /> 3-Axis Misalignment
                </div>
              </div>
            </div>

            {/* Right: Animated Showcase Stage */}
            <div className="rc__hero-visual rc__hero-animate rc__hero-animate--visual">
              <div className="rc__hero-stage">
                <div className="rc__hero-glow-ring" />
                <div className="rc__hero-orbit-ring" />

                <div className="rc__hero-image-wrap">
                  <img
                    src={HERO_IMG}
                    alt="Flexocon Grid Spring Resilient Coupling"
                    className="rc__hero-product-img"
                  />
                </div>

                {/* Floating Badge — Top */}
                <div className="rc__hero-badge rc__hero-badge--top">
                  <div className="rc__hero-badge-icon">
                    <FaBolt />
                  </div>
                  <div className="rc__hero-badge-text">
                    <strong>80% Shock Absorption</strong>
                    <small>Grid Spring Element</small>
                  </div>
                </div>

                {/* Floating Badge — Bottom */}
                <div className="rc__hero-badge rc__hero-badge--bottom">
                  <div className="rc__hero-badge-icon">
                    <FaAward />
                  </div>
                  <div className="rc__hero-badge-text">
                    <strong>All Metal Build</strong>
                    <small>No Wear-Out Components</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CORE / CONSTRUCTION ═══ */}
      <section className="rc__construction">
        <div className="rc__container">
          <div className="rc__construction-grid">
            {coreParts.map((part, index) => (
              <Reveal key={part.label} direction="up" delay={index * 90}>
                <article className="rc__construction-card">
                  <span className="rc__construction-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="rc__construction-icon">{part.icon}</div>
                  <h2 className="rc__construction-title">{part.label}</h2>
                  <p className="rc__construction-text">{part.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className="rc__overview">
        <div className="rc__container">
          <div className="rc__overview-row">
            <Reveal direction="left" className="rc__overview-media-wrap">
              <div className="rc__overview-media">
                <img
                  src={HERO_IMG}
                  alt="Resilient Coupling Detail"
                  loading="lazy"
                />
                <div className="rc__overview-badge">
                  <strong>80%</strong>
                  <span>Shock Damping</span>
                </div>
                <div className="rc__overview-line" />
              </div>
            </Reveal>

            <Reveal
              direction="right"
              delay={130}
              className="rc__overview-content-wrap"
            >
              <div className="rc__overview-content">
                <span className="rc__section-tag">Resilient Coupling</span>

                <h2 className="rc__section-title">
                  Grid Spring — The Heart of the Coupling
                </h2>

                <p className="rc__paragraph">
                  The Flexocon Grid Spring Resilient Coupling comprises mainly{" "}
                  <strong>two hubs</strong>, a{" "}
                  <strong>grid spring element</strong>, and a{" "}
                  <strong>protective cover</strong> to prevent the spring from
                  flying off due to centrifugal force and to retain grease.
                </p>

                <p className="rc__paragraph">
                  The grid spring element provides{" "}
                  <strong>variable flexibility</strong> — resiliency that
                  changes with load — with damping properties making the
                  coupling ideal for drives involving{" "}
                  <strong>high shock loads up to 80%</strong>.
                </p>

                <p className="rc__paragraph">
                  Misalignment — angular, parallel, or axial — that inevitably
                  occurs between rotating shafts which are independently
                  supported, is absorbed by the spring element within allowable
                  limits.
                </p>

                <div className="rc__quote">
                  <FaQuoteLeft />
                  <p>
                    All-metal construction — no fast-wearing components.
                    Transmits full torque with dampened vibration and reduced
                    peak loads.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="rc__features">
        <div className="rc__container">
          <Reveal direction="up">
            <div className="rc__section-heading">
              <span className="rc__section-tag">Key Advantages</span>
              <h2 className="rc__section-title">Features &amp; Benefits</h2>
              <p className="rc__section-subtitle">
                All-metal resilient coupling for maximum performance
              </p>
            </div>
          </Reveal>

          <div className="rc__features-grid">
            {features.map((feature, index) => (
              <Reveal key={feature.title} direction="up" delay={index * 70}>
                <article className="rc__feature-card">
                  <div className="rc__feature-icon">{feature.icon}</div>
                  <div className="rc__feature-body">
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                  <span className="rc__feature-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TYPES / RANGE ═══ */}
      <section className="rc__range">
        <div className="rc__container">
          <Reveal direction="up">
            <div className="rc__section-heading">
              <span className="rc__section-tag">Product Range</span>
              <h2 className="rc__section-title">
                Range of Resilient Couplings
              </h2>
              <p className="rc__section-subtitle">
                Multiple configurations for diverse requirements
              </p>
            </div>
          </Reveal>

          <div className="rc__range-grid">
            {couplingTypes.map((item, index) => (
              <Reveal key={item.name} direction="up" delay={index * 90}>
                <article className="rc__range-card">
                  <div className="rc__range-top">
                    <span className="rc__range-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rc__range-tag">{item.tag}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SPECIFICATIONS ═══ */}
      <section className="rc__specifications">
        <div className="rc__container">
          <Reveal direction="up">
            <div className="rc__section-heading">
              <span className="rc__section-tag">Engineering Data</span>
              <h2 className="rc__section-title">Technical Specifications</h2>
              <p className="rc__section-subtitle">
                Precision-engineered with all-metal construction
              </p>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="rc__specification-card">
              <div className="rc__specification-header">
                <div>
                  <span>Technical Data</span>
                  <h3>Resilient Coupling Parameters</h3>
                </div>
                <FaCog />
              </div>

              <div className="rc__table-wrap">
                <table className="rc__table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Specification Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specifications.map((spec) => (
                      <tr key={spec.label}>
                        <td>{spec.label}</td>
                        <td>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={150}>
            <p className="rc__specification-note">
              <FaCheckCircle />
              Final selection depends on transmitted power, shaft size,
              operating speed, and misalignment requirements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══ APPLICATIONS ═══ */}
      <section className="rc__applications">
        <div className="rc__container">
          <Reveal direction="up">
            <div className="rc__section-heading">
              <span className="rc__section-tag">Industrial Uses</span>
              <h2 className="rc__section-title">Typical Applications</h2>
              <p className="rc__section-subtitle">
                Designed for high vibration environments, pulsating loads, and
                drives with intentional shaft misalignment.
              </p>
            </div>
          </Reveal>

          <div className="rc__application-grid">
            {applications.map((app, index) => (
              <Reveal key={app.title} direction="up" delay={index * 55}>
                <article className="rc__application-card">
                  <span className="rc__application-icon">{app.icon}</span>
                  <h3>{app.title}</h3>
                  <FaArrowRight className="rc__application-arrow" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="rc__faq">
        <div className="rc__container">
          <div className="rc__faq-layout">
            <Reveal direction="left">
              <div className="rc__faq-introduction">
                <span className="rc__section-tag">Common Questions</span>
                <h2 className="rc__section-title">
                  Frequently Asked Questions
                </h2>
                <p className="rc__paragraph">
                  Find answers regarding shock damping, grid spring replacement,
                  misalignment limits, and sizing.
                </p>

                <Link to="/contact" className="rc__faq-contact">
                  <FaPhoneAlt />
                  <div>
                    <span>Need selection assistance?</span>
                    <strong>Talk to our engineers</strong>
                  </div>
                  <FaArrowRight />
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="rc__faq-list">
                {faqData.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <article
                      key={faq.q}
                      className={`rc__faq-item ${isOpen ? "rc__faq-item--open" : ""}`}
                    >
                      <button
                        type="button"
                        className="rc__faq-question"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.q}</span>
                        <span className="rc__faq-control">
                          {isOpen ? <FaMinus /> : <FaPlus />}
                        </span>
                      </button>

                      <div className="rc__faq-answer-wrap">
                        <p className="rc__faq-answer">{faq.a}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ WHY FLEXCON ═══ */}
      <section className="rc__why">
        <div className="rc__container">
          <div className="rc__why-layout">
            <Reveal direction="left">
              <div className="rc__why-introduction">
                <span className="rc__section-tag">The Flexocon Edge</span>
                <h2 className="rc__section-title">
                  All-Metal Performance, Proven Reliability
                </h2>
                <p className="rc__paragraph">
                  Over 25 years of engineering manufacturing delivering superior
                  shock damping, misalignment resilience, and exceptional
                  service life.
                </p>

                <div className="rc__why-highlight">
                  <FaStar />
                  <div>
                    <strong>25+</strong>
                    <span>Years Manufacturing Excellence</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="rc__why-list">
                {whyUs.map((item, index) => (
                  <div className="rc__why-item" key={item}>
                    <FaCheckCircle />
                    <span>{item}</span>
                    <small>{String(index + 1).padStart(2, "0")}</small>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ GALLERY ═══ */}
      <section className="rc__gallery">
        <div className="rc__container">
          <Reveal direction="up">
            <div className="rc__section-heading">
              <span className="rc__section-tag">Product Gallery</span>
              <h2 className="rc__section-title">Resilient Coupling Showcase</h2>
              <p className="rc__section-subtitle">
                Explore grid spring, split cover, brake drum, and spacer
                configurations.
              </p>
            </div>
          </Reveal>

          <div className="rc__gallery-grid">
            {gallery.map((image, index) => (
              <Reveal key={image.src} direction="up" delay={index * 80}>
                <button
                  type="button"
                  className="rc__gallery-item"
                  onClick={() => setLb({ open: true, idx: index })}
                  aria-label={`Open image: ${image.title}`}
                >
                  <img src={image.src} alt={image.title} loading="lazy" />
                  <span className="rc__gallery-overlay">
                    <FaSearchPlus />
                    <strong>{image.title}</strong>
                    <small>View image</small>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="rc__cta">
        <div className="rc__container">
          <Reveal direction="up">
            <div className="rc__cta-box">
              <div className="rc__cta-icon">
                <FaCog />
              </div>

              <div className="rc__cta-content">
                <span>Need a Custom Resilient Coupling?</span>
                <h2>Get Sizing &amp; Pricing Assistance</h2>
                <p>
                  Any bore, keyway, cover type, or spacer — engineered to your
                  exact specifications.
                </p>
              </div>

              <Link to="/contact" className="rc__button rc__button--white">
                <FaPhoneAlt />
                Contact Us
                <FaArrowRight />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ LIGHTBOX ═══ */}
      {lb.open && (
        <div
          className="rc__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Product image gallery"
          onClick={() => setLb({ open: false, idx: 0 })}
        >
          <div
            className="rc__lightbox-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="rc__lightbox-close"
              onClick={() => setLb({ open: false, idx: 0 })}
              aria-label="Close image"
            >
              <FaTimes />
            </button>

            <button
              type="button"
              className="rc__lightbox-navigation rc__lightbox-navigation--previous"
              onClick={() =>
                setLb((p) => ({
                  ...p,
                  idx: (p.idx - 1 + gallery.length) % gallery.length,
                }))
              }
              aria-label="Previous image"
            >
              &#8249;
            </button>

            <img
              src={gallery[lb.idx].src}
              alt={gallery[lb.idx].title}
              className="rc__lightbox-image"
            />

            <button
              type="button"
              className="rc__lightbox-navigation rc__lightbox-navigation--next"
              onClick={() =>
                setLb((p) => ({ ...p, idx: (p.idx + 1) % gallery.length }))
              }
              aria-label="Next image"
            >
              &#8250;
            </button>

            <div className="rc__lightbox-caption">
              <strong>{gallery[lb.idx].title}</strong>
              <span>
                {lb.idx + 1} / {gallery.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResilientCoupling;
