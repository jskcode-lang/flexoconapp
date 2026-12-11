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
  FaClock,
  FaCubes,
  FaCompressArrowsAlt,
  FaIndustry,
  FaFan,
  FaOilCan,
  FaWater,
  FaTools,
  FaStar,
  FaPlus,
  FaMinus,
  FaWeight,
  FaRulerCombined,
  FaThermometerHalf,
  FaCrosshairs,
} from "react-icons/fa";
import "./GearedCoupling.css";

const BASE = import.meta.env.BASE_URL || "/flexoconapp";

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
    up: "gc__rv--up",
    down: "gc__rv--down",
    left: "gc__rv--left",
    right: "gc__rv--right",
    none: "gc__rv--none",
  };
  return (
    <div
      ref={ref}
      className={`gc__rv ${d[dir]} ${vis ? "gc__rv--vis" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ─── Data ──────────────────────────────────────────────────────
const HERO_IMG = BASE + "assets/geared_coupling.png";

const coreParts = [
  {
    icon: <FaCog />,
    label: "Toothed Hubs",
    desc: "Two identical precision-machined toothed hubs for secure shaft connection and torque transfer.",
  },
  {
    icon: <FaSyncAlt />,
    label: "Flanged Sleeves",
    desc: "Two identical flanged sleeves with internal teeth meshing with hub teeth for flexible power transmission.",
  },
  {
    icon: <FaShieldAlt />,
    label: "Sealing System",
    desc: "Gasket, O-rings over hubs, lube plugs, and bolts with spring washers for leak-tight grease retention.",
  },
];

const features = [
  {
    icon: <FaWeight />,
    title: "High Power-to-Weight Ratio",
    text: "Delivers maximum torque transmission with minimum weight — optimizing equipment performance and reducing structural loads.",
  },
  {
    icon: <FaCubes />,
    title: "Compact Assembly",
    text: "Space-efficient design allowing installation in confined areas without compromising torque capacity or misalignment accommodation.",
  },
  {
    icon: <FaCompressArrowsAlt />,
    title: "3-Axis Misalignment",
    text: "Accommodates angular (±1.5°), parallel, and axial misalignment between independently supported rotating shafts.",
  },
  {
    icon: <FaRulerCombined />,
    title: "Larger Bore Capacities",
    text: "Available with larger bore sizes to accommodate heavy-duty shaft diameters for high-torque industrial applications.",
  },
  {
    icon: <FaCog />,
    title: "Crown Gear Teeth",
    text: "Crown gear tooth profile ensures longer service life, better load distribution, and smoother meshing under misaligned conditions.",
  },
  {
    icon: <FaCrosshairs />,
    title: "Less Backlash Error",
    text: "Precision-manufactured tooth profiles minimize backlash — critical for applications requiring accurate rotational positioning.",
  },
  {
    icon: <FaThermometerHalf />,
    title: "Heat Treated Components",
    text: "Hubs and sleeves are heat treated as per application requirements for enhanced hardness, wear resistance, and fatigue life.",
  },
  {
    icon: <FaBolt />,
    title: "Close Tolerance Bolts",
    text: "Fitted with close tolerance connecting bolts for precise assembly, uniform load distribution, and vibration-free operation.",
  },
  {
    icon: <FaTools />,
    title: "Interchangeable Parts",
    text: "Standardized component design allows easy replacement and interchangeability — reducing inventory and maintenance costs.",
  },
  {
    icon: <FaClock />,
    title: "Up to 120°C Service",
    text: "Generally suitable for operating temperatures up to 120°C — covering most industrial drive applications.",
  },
];

const couplingTypes = [
  {
    name: "Full Geared Coupling",
    desc: "Standard configuration with two toothed hubs and two flanged sleeves — maximum flexibility for all misalignment types.",
    tag: "Standard",
  },
  {
    name: "Half Geared Half Rigid Coupling",
    desc: "One geared half and one rigid half — for applications requiring flexibility on one end and rigidity on the other.",
    tag: "Standard",
  },
  {
    name: "Mill Motor Type Coupling",
    desc: "Heavy-duty coupling designed for mill motor drives in steel plants, paper mills, and heavy rolling applications.",
    tag: "Heavy Duty",
  },
  {
    name: "Brake Drum Type Geared Coupling",
    desc: "Integrated brake drum for applications requiring coupling and braking function in a single compact unit.",
    tag: "Special",
  },
  {
    name: "Spacer Type Geared Coupling",
    desc: "Extended spacer between hubs for easy maintenance access to seals and bearings without moving connected equipment.",
    tag: "Special",
  },
  {
    name: "Brake-Disc Type Geared Coupling",
    desc: "Integrated brake disc design for high-speed braking applications with precise stopping control.",
    tag: "Special",
  },
  {
    name: "Shear Pin Type Geared Coupling",
    desc: "Incorporates shear pins as mechanical fuse to protect equipment from overload and sudden shock conditions.",
    tag: "Safety",
  },
  {
    name: "Slide Type Geared Coupling",
    desc: "Allows axial sliding movement for applications with significant thermal growth or equipment that requires axial freedom.",
    tag: "Special",
  },
  {
    name: "Vertical Type Geared Coupling",
    desc: "Specifically designed for vertical shaft installations in pumps, turbines, and other vertical drive systems.",
    tag: "Special",
  },
  {
    name: "Single Sleeve Type Coupling",
    desc: "Compact single sleeve design connecting two toothed hubs — ideal for space-constrained installations.",
    tag: "Compact",
  },
  {
    name: "Floating Shaft Type Coupling",
    desc: "Extended floating shaft connecting two geared coupling halves — for applications requiring large shaft separation.",
    tag: "Special",
  },
  {
    name: "Limiting End-Float Coupling",
    desc: "Controls and limits axial end-float movement of connected shafts within predetermined allowable limits.",
    tag: "Precision",
  },
  {
    name: "Torsion Shaft Geared Coupling",
    desc: "Incorporates a torsion shaft element for controlled torsional flexibility and vibration dampening.",
    tag: "Special",
  },
];

const faqData = [
  {
    q: "What is the angular misalignment capacity?",
    a: "Standard Flexocon Geared Couplings provide up to ±1.5° angular misalignment capacity. Custom configurations can be designed for specific misalignment requirements beyond this range.",
  },
  {
    q: "What materials are used in manufacturing?",
    a: "Hubs and sleeves are manufactured from tested raw materials including EN8, EN9, alloy steel, and SG Iron. All components undergo heat treatment as per application requirements and continuous inspection.",
  },
  {
    q: "What is the maximum operating temperature?",
    a: "Standard geared couplings are generally used up to 120°C. For higher temperature applications, special materials and lubricants can be specified during the design phase.",
  },
  {
    q: "Can you manufacture custom bore and keyway?",
    a: "Yes, we manufacture couplings with custom bore diameters, keyway sizes, and special configurations as per your exact shaft requirements and application specifications.",
  },
  {
    q: "What type of lubrication is used?",
    a: "Couplings are grease or oil lubricated with O-ring seals over the hubs for leak-tight retention. Lube plugs are provided for easy re-lubrication during maintenance intervals.",
  },
];

const applications = [
  { title: "Steel Rolling Mills", icon: <FaIndustry /> },
  { title: "Pumps & Compressors", icon: <FaFan /> },
  { title: "Cement Plants", icon: <FaCubes /> },
  { title: "Paper & Textile Mills", icon: <FaCog /> },
  { title: "Sugar Industries", icon: <FaIndustry /> },
  { title: "Mining & Crushers", icon: <FaTools /> },
  { title: "Marine Drives", icon: <FaWater /> },
  { title: "Oil & Gas", icon: <FaOilCan /> },
  { title: "Power Generation", icon: <FaBolt /> },
  { title: "Conveyors & Mixers", icon: <FaSyncAlt /> },
];

const specifications = [
  { label: "Construction", value: "Precision Machined Alloy Steel / SG Iron" },
  {
    label: "Components",
    value: "2 Toothed Hubs, 2 Flanged Sleeves, Gasket, O-rings",
  },
  { label: "Tooth Profile", value: "Crown Gear Teeth (Crowned Tooth)" },
  { label: "Hub Material", value: "EN8 / EN9 / Alloy Steel / SG Iron" },
  { label: "Sleeve Material", value: "Cast Steel / Forged Steel" },
  { label: "Heat Treatment", value: "As per application requirement" },
  { label: "Angular Misalignment", value: "Up to ±1.5° (Standard)" },
  { label: "Parallel Misalignment", value: "As per coupling size" },
  { label: "Axial Misalignment", value: "As per coupling size" },
  { label: "Temperature Range", value: "Up to 120°C (Standard)" },
  { label: "Lubrication", value: "Grease / Oil — O-ring Sealed" },
  { label: "Bolt Type", value: "Close Tolerance Connecting Bolts" },
  { label: "Balancing", value: "Static / Dynamic as required" },
  {
    label: "Manufacturing",
    value: "Special Purpose Machines, Jigs & Fixtures",
  },
];

const whyUs = [
  "Precision manufacturing with special purpose machines",
  "Tested raw materials with continuous inspection",
  "Crown gear teeth for longer service life",
  "±1.5° angular misalignment as standard",
  "High power-to-weight ratio",
  "Compact assembly — space efficient",
  "Less backlash error — precision tooth profiles",
  "Heat treated as per application",
  "Close tolerance bolts — vibration free",
  "Custom jigs, fixtures, tooling & gauges",
  "25+ years manufacturing expertise",
  "ISO 9001:2008 certified quality",
];

const gallery = [
  { src: BASE + "/assets/images/gc-1.jpg", title: "Full Geared Coupling" },
  { src: BASE + "/assets/images/gc-2.jpg", title: "Half Geared Half Rigid" },
  { src: BASE + "/assets/images/gc-3.jpg", title: "Mill Motor Type Coupling" },
  { src: BASE + "/assets/images/gc-4.jpg", title: "Crown Gear Teeth Detail" },
  {
    src: BASE + "/assets/images/gc-5.jpg",
    title: "Brake Drum Geared Coupling",
  },
  { src: BASE + "/assets/images/gc-6.jpg", title: "Spacer Type Assembly" },
];

// ─── Component ─────────────────────────────────────────────────
const GearedCoupling = () => {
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
    <div className="gc">
      {/* ═══ HERO ═══ */}
      <section className="gc__hero">
        <div
          className="gc__hero-background"
          style={{
            backgroundImage: `url("${BASE}/assets/images/pbtc/pbtc-hero.jpg")`,
          }}
        />
        <div className="gc__hero-overlay" />

        <div className="gc__hero-container">
          <div className="gc__hero-grid">
            {/* Left Column: Text */}
            <div className="gc__hero-content">
              <nav
                className="gc__breadcrumb gc__hero-animate gc__hero-animate--1"
                aria-label="Breadcrumb"
              >
                <Link to="/products">Products</Link>
                <FaChevronRight />
                <Link to="/products">Mechanical Power Transmission</Link>
                <FaChevronRight />
                <span>Geared Coupling</span>
              </nav>

              <span className="gc__hero-eyebrow gc__hero-animate gc__hero-animate--2">
                Precision Power Transmission Solutions
              </span>

              <h1 className="gc__hero-title gc__hero-animate gc__hero-animate--3">
                Flexocon
                <span>Geared Coupling</span>
              </h1>

              <p className="gc__hero-description gc__hero-animate gc__hero-animate--4">
                Precision-manufactured flexible gear coupling for efficient{" "}
                <strong>mechanical power transmission</strong>. Accommodates
                angular (±1.5°), parallel &amp; axial misalignment with{" "}
                <strong>crown gear teeth</strong> for longer service life.
              </p>

              <div className="gc__hero-actions gc__hero-animate gc__hero-animate--5">
                <Link to="/contact" className="gc__button gc__button--primary">
                  <FaPhoneAlt />
                  Request a Quote
                </Link>

                <a
                  href={BASE + "/assets/brochure/brochure.pdf"}
                  download
                  className="gc__button gc__button--outline"
                >
                  <FaFileDownload />
                  Download Brochure
                </a>
              </div>

              <div className="gc__hero-chips gc__hero-animate gc__hero-animate--6">
                <div className="gc__hero-chip">
                  <FaCog /> Crown Gear Teeth
                </div>
                <div className="gc__hero-chip">
                  <FaCompressArrowsAlt /> ±1.5° Angular
                </div>
                <div className="gc__hero-chip">
                  <FaThermometerHalf /> Up to 120°C
                </div>
              </div>
            </div>

            {/* Right Column: Animated Hero Visual */}
            <div className="gc__hero-visual gc__hero-animate gc__hero-animate--visual">
              <div className="gc__hero-stage">
                <div className="gc__hero-glow-ring" />
                <div className="gc__hero-orbit-ring" />

                <div className="gc__hero-image-wrap">
                  <img
                    src={HERO_IMG}
                    alt="Flexocon Geared Coupling Assembly"
                    className="gc__hero-product-img"
                  />
                </div>

                {/* Floating Badge: Top */}
                <div className="gc__hero-badge gc__hero-badge--top">
                  <div className="gc__hero-badge-icon">
                    <FaCog />
                  </div>
                  <div className="gc__hero-badge-text">
                    <strong>Crown Gear Teeth</strong>
                    <small>Longer Life & Less Backlash</small>
                  </div>
                </div>

                {/* Floating Badge: Bottom */}
                <div className="gc__hero-badge gc__hero-badge--bottom">
                  <div className="gc__hero-badge-icon">
                    <FaCrosshairs />
                  </div>
                  <div className="gc__hero-badge-text">
                    <strong>±1.5° Angular</strong>
                    <small>High Misalignment Tolerance</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONSTRUCTION (3-Item Fitted Grid) ═══ */}
      <section className="gc__construction">
        <div className="gc__container">
          <div className="gc__construction-grid">
            {coreParts.map((part, index) => (
              <Reveal key={part.label} direction="up" delay={index * 90}>
                <article className="gc__construction-card">
                  <span className="gc__construction-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="gc__construction-icon">{part.icon}</div>
                  <h2 className="gc__construction-title">{part.label}</h2>
                  <p className="gc__construction-text">{part.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className="gc__about">
        <div className="gc__container">
          <div className="gc__about-row">
            <Reveal direction="left" className="gc__about-media-wrap">
              <div className="gc__about-media">
                <img
                  src={HERO_IMG}
                  alt="Flexocon Geared Coupling"
                  loading="lazy"
                />
                <div className="gc__about-badge">
                  <strong>±1.5°</strong>
                  <span>Angular Tolerance</span>
                </div>
                <div className="gc__about-line" />
              </div>
            </Reveal>

            <Reveal
              direction="right"
              delay={130}
              className="gc__about-content-wrap"
            >
              <div className="gc__about-content">
                <span className="gc__section-tag">Geared Coupling</span>

                <h2 className="gc__section-title">
                  Precision Gear Coupling Technology
                </h2>

                <p className="gc__paragraph">
                  Flexocon Geared Coupling is used to join two rotating shafts
                  for efficient transmission of{" "}
                  <strong>mechanical power</strong>. The full gear flexible
                  coupling consists of{" "}
                  <strong>two identical toothed hubs</strong>,{" "}
                  <strong>two identical flanged sleeves</strong> with internal
                  teeth, a gasket, bolts with spring washers, lube plugs, and{" "}
                  <strong>O-ring seals</strong> for grease retention.
                </p>

                <p className="gc__paragraph">
                  Flexocon Geared Couplings are manufactured employing{" "}
                  <strong>tested raw materials</strong> through precision
                  manufacturing processes using{" "}
                  <strong>
                    special purpose machines, jigs, fixtures, tooling and gauges
                  </strong>{" "}
                  — subject to continuous inspection at every stage.
                </p>

                <p className="gc__paragraph">
                  They are designed to accommodate{" "}
                  <strong>angular, parallel, and axial misalignments</strong>.
                  Up to <strong>±1.5° angular misalignment</strong> capacity is
                  provided in standard couplings.
                </p>

                <div className="gc__quote">
                  <FaQuoteLeft />
                  <p>
                    Crown gear teeth, close tolerance bolts, and heat-treated
                    components ensure longer life, less backlash, and
                    vibration-free power transmission.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section className="gc__features">
        <div className="gc__container">
          <Reveal direction="up">
            <div className="gc__section-heading">
              <span className="gc__section-tag">Key Advantages</span>
              <h2 className="gc__section-title">Features &amp; Benefits</h2>
              <p className="gc__section-subtitle">
                Precision-engineered for maximum power transmission efficiency
              </p>
            </div>
          </Reveal>

          <div className="gc__features-grid">
            {features.map((feature, index) => (
              <Reveal key={feature.title} direction="up" delay={index * 70}>
                <article className="gc__feature-card">
                  <div className="gc__feature-icon">{feature.icon}</div>
                  <div className="gc__feature-body">
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                  <span className="gc__feature-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TYPES / RANGE ═══ */}
      <section className="gc__range">
        <div className="gc__container">
          <Reveal direction="up">
            <div className="gc__section-heading">
              <span className="gc__section-tag">Product Range</span>
              <h2 className="gc__section-title">Range of Geared Couplings</h2>
              <p className="gc__section-subtitle">
                13 configurations for every industrial requirement
              </p>
            </div>
          </Reveal>

          <div className="gc__range-grid">
            {couplingTypes.map((item, index) => (
              <Reveal key={item.name} direction="up" delay={index * 90}>
                <article className="gc__range-card">
                  <div className="gc__range-top">
                    <span className="gc__range-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="gc__range-tag">{item.tag}</span>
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
      <section className="gc__specifications">
        <div className="gc__container">
          <Reveal direction="up">
            <div className="gc__section-heading">
              <span className="gc__section-tag">Engineering Data</span>
              <h2 className="gc__section-title">Technical Specifications</h2>
              <p className="gc__section-subtitle">
                Manufactured using special purpose machines with continuous
                quality inspection
              </p>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="gc__specification-card">
              <div className="gc__specification-header">
                <div>
                  <span>Technical Data</span>
                  <h3>Geared Coupling Parameters</h3>
                </div>
                <FaCog />
              </div>

              <div className="gc__table-wrap">
                <table className="gc__table">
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
            <p className="gc__specification-note">
              <FaCheckCircle />
              Final selection depends on transmitted power, shaft size,
              operating speed, and misalignment requirements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══ APPLICATIONS ═══ */}
      <section className="gc__applications">
        <div className="gc__container">
          <Reveal direction="up">
            <div className="gc__section-heading">
              <span className="gc__section-tag">Industrial Uses</span>
              <h2 className="gc__section-title">Typical Applications</h2>
              <p className="gc__section-subtitle">
                Designed for high vibration environments, pulsating loads, and
                drives with intentional shaft misalignment.
              </p>
            </div>
          </Reveal>

          <div className="gc__application-grid">
            {applications.map((app, index) => (
              <Reveal key={app.title} direction="up" delay={index * 55}>
                <article className="gc__application-card">
                  <span className="gc__application-icon">{app.icon}</span>
                  <h3>{app.title}</h3>
                  <FaArrowRight className="gc__application-arrow" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="gc__faq">
        <div className="gc__container">
          <div className="gc__faq-layout">
            <Reveal direction="left">
              <div className="gc__faq-introduction">
                <span className="gc__section-tag">Common Questions</span>
                <h2 className="gc__section-title">
                  Frequently Asked Questions
                </h2>
                <p className="gc__paragraph">
                  Find answers regarding torque ratings, crown teeth,
                  misalignment limits, and sizing.
                </p>

                <Link to="/contact" className="gc__faq-contact">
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
              <div className="gc__faq-list">
                {faqData.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <article
                      key={faq.q}
                      className={`gc__faq-item ${isOpen ? "gc__faq-item--open" : ""}`}
                    >
                      <button
                        type="button"
                        className="gc__faq-question"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.q}</span>
                        <span className="gc__faq-control">
                          {isOpen ? <FaMinus /> : <FaPlus />}
                        </span>
                      </button>

                      <div className="gc__faq-answer-wrap">
                        <p className="gc__faq-answer">{faq.a}</p>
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
      <section className="gc__why">
        <div className="gc__container">
          <div className="gc__why-layout">
            <Reveal direction="left">
              <div className="gc__why-introduction">
                <span className="gc__section-tag">The Flexocon Edge</span>
                <h2 className="gc__section-title">
                  Precision Manufacturing, Proven Performance
                </h2>
                <p className="gc__paragraph">
                  With over 25 years of engineering manufacturing, Flexocon
                  Geared Couplings provide rock-solid reliability across the
                  nation.
                </p>

                <div className="gc__why-highlight">
                  <FaStar />
                  <div>
                    <strong>25+</strong>
                    <span>Years Manufacturing Excellence</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="gc__why-list">
                {whyUs.map((item, index) => (
                  <div className="gc__why-item" key={item}>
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
      <section className="gc__gallery">
        <div className="gc__container">
          <Reveal direction="up">
            <div className="gc__section-heading">
              <span className="gc__section-tag">Product Gallery</span>
              <h2 className="gc__section-title">Geared Coupling Showcase</h2>
              <p className="gc__section-subtitle">
                Explore full geared, half geared, spacer, brake drum, and mill
                motor configurations.
              </p>
            </div>
          </Reveal>

          <div className="gc__gallery-grid">
            {gallery.map((image, index) => (
              <Reveal key={image.src} direction="up" delay={index * 80}>
                <button
                  type="button"
                  className="gc__gallery-item"
                  onClick={() => setLb({ open: true, idx: index })}
                  aria-label={`Open image: ${image.title}`}
                >
                  <img src={image.src} alt={image.title} loading="lazy" />
                  <span className="gc__gallery-overlay">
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
      <section className="gc__cta">
        <div className="gc__container">
          <Reveal direction="up">
            <div className="gc__cta-box">
              <div className="gc__cta-icon">
                <FaCog />
              </div>

              <div className="gc__cta-content">
                <span>Need a Custom Geared Coupling?</span>
                <h2>Get Sizing &amp; Pricing Assistance</h2>
                <p>
                  Any size, bore, keyway, or configuration — engineered to your
                  exact specifications.
                </p>
              </div>

              <Link to="/contact" className="gc__button gc__button--white">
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
          className="gc__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Product image gallery"
          onClick={() => setLb({ open: false, idx: 0 })}
        >
          <div
            className="gc__lightbox-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="gc__lightbox-close"
              onClick={() => setLb({ open: false, idx: 0 })}
              aria-label="Close image"
            >
              <FaTimes />
            </button>

            <button
              type="button"
              className="gc__lightbox-navigation gc__lightbox-navigation--previous"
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
              className="gc__lightbox-image"
            />

            <button
              type="button"
              className="gc__lightbox-navigation gc__lightbox-navigation--next"
              onClick={() =>
                setLb((p) => ({ ...p, idx: (p.idx + 1) % gallery.length }))
              }
              aria-label="Next image"
            >
              &#8250;
            </button>

            <div className="gc__lightbox-caption">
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

export default GearedCoupling;
