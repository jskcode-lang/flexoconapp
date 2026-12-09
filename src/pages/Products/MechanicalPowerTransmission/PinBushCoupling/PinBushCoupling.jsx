import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaAward,
  FaBan,
  FaBolt,
  FaCheckCircle,
  FaChevronRight,
  FaCog,
  FaCompressArrowsAlt,
  FaCubes,
  FaFan,
  FaFileDownload,
  FaIndustry,
  FaMinus,
  FaOilCan,
  FaPhoneAlt,
  FaPlus,
  FaQuoteLeft,
  FaSearchPlus,
  FaShieldAlt,
  FaStar,
  FaSyncAlt,
  FaTimes,
  FaTools,
  FaWater,
} from "react-icons/fa";
import "./PinBushCoupling.css";

const BASE = import.meta.env.BASE_URL || "/";
const asset = (path) => {
  const clean = path.startsWith("/") ? path.slice(1) : path;
  const base = BASE.endsWith("/") ? BASE : BASE + "/";
  return base + clean;
};

// ─── Image Assets ─────────────────────────────────────────────
const HERO_IMAGE = asset("assets/images/pbtc/pbtc-hero.jpg");
const PIN_BUSH_IMAGE = asset("assets/pinbush_coupling.png");

// ─── Intersection Observer Hook ───────────────────────────────
const useInView = ({
  threshold = 0.12,
  rootMargin = "0px 0px -40px 0px",
} = {}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || visible) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, visible]);

  return [ref, visible];
};

// ─── Reveal Animation Wrapper ─────────────────────────────────
const Reveal = ({ children, direction = "up", delay = 0, className = "" }) => {
  const [ref, visible] = useInView();

  return (
    <div
      ref={ref}
      className={[
        "pbc__reveal",
        `pbc__reveal--${direction}`,
        visible ? "pbc__reveal--visible" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ─── Pin Bush Data ───────────────────────────────────────────
const constructionParts = [
  {
    number: "01",
    icon: <FaBolt />,
    title: "Type - FPB/FSPB",
    description:
      "A flexible coupling combined with a brake drum, designed for torque transmission and braking in one compact unit. It uses pins and rubber bushes to absorb shocks, vibrations, and minor misalignments.",
  },
  {
    number: "02",
    icon: <FaCubes />,
    title: "Type - PB",
    description:
      "A flexible coupling designed to transmit torque while accommodating slight misalignments and dampening vibrations. It uses pins fitted with straight cylindrical rubber bushes, offering a simple and efficient connection between two shafts.",
  },
  {
    number: "03",
    icon: <FaCog />,
    title: "Type - PBD",
    description:
      "A flexible coupling combined with a brake drum, designed for torque transmission and braking in one compact unit. It uses pins and rubber bushes to absorb shocks, vibrations, and minor misalignments. Ideal for systems requiring both power transmission and braking.",
  },
];

const pinBushFeatures = [
  {
    icon: <FaBan />,
    title: "No Lubrication Required",
    text: "Operates 100% dry without grease or oil, drastically cutting routine servicing and environmental contamination.",
  },
  {
    icon: <FaCompressArrowsAlt />,
    title: "Misalignment Accommodation",
    text: "Special rubber bushes flex dynamically to absorb slight angular, parallel, and axial shaft misalignments.",
  },
  {
    icon: <FaSyncAlt />,
    title: "Torsional Vibration Damping",
    text: "The cushioned drive cushions motor pulse surges, minimizing resonance and cyclic fatigue across drivetrains.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Shock & Impact Resilience",
    text: "Provides full reversing resiliency and safeguards driven gearboxes and motors from sudden peak loads.",
  },
  {
    icon: <FaTools />,
    title: "Simple Pin Bush Replacement",
    text: "Bushes can be inspected and swapped rapidly without disturbing the driving or driven equipment alignment.",
  },
  {
    icon: <FaAward />,
    title: "Cost-Effective & Reliable",
    text: "An economical, battle-tested mechanical coupling suitable for continuous heavy industrial plant duty.",
  },
];

const couplingRange = [
  {
    number: "01",
    tag: "Standard",
    title: "Pin Bush Flexible Coupling",
    description:
      "Standard cushioned-drive coupling with high-tensile pins and rubber bushes for reliable general-purpose torque transmission.",
  },
  {
    number: "02",
    tag: "Brake Type",
    title: "Brake Drum-cum-Flexible Coupling",
    description:
      "Manufactured with precision brake drums in diverse diameters to suit shoe and thruster braking setups.",
  },
  {
    number: "03",
    tag: "Heavy Duty",
    title: "Cast Steel Flange Coupling",
    description:
      "Engineered with cast steel flanges to endure severe reversing torque, high peripheral speeds, and shock loads.",
  },
  {
    number: "04",
    tag: "Custom",
    title: "Custom Machined Bore Variants",
    description:
      "Supplied with rough bores or customized pilot bores, keyways, and special hub lengths according to motor shaft specs.",
  },
];

const pinBushSpecifications = [
  { label: "Coupling Type", value: "Cushioned Pin & Bush Drive" },
  { label: "Torque Transmission", value: "High-Tensile Precision Bolts" },
  {
    label: "Flexible Cushion Element",
    value: "Specially Formulated Synthetic Rubber Bushes",
  },
  {
    label: "Standard Flange Material",
    value: "High-Grade Cast Iron (FG 200 / 260)",
  },
  {
    label: "Heavy Duty Flange Material",
    value: "Cast Steel (Application Specific)",
  },
  { label: "Standard Model Range", value: "20 Models Available" },
  { label: "Power Rating Range", value: "0.81 kW to 249 kW at 100 RPM" },
  { label: "Lubrication", value: "100% Lubrication Free" },
  {
    label: "Brake Drum Options",
    value: "Standard & Custom Brake Drum Diameters",
  },
];

const applications = [
  { icon: <FaCog />, title: "Electric Motors & Gearboxes" },
  { icon: <FaCubes />, title: "Belt & Screw Conveyors" },
  { icon: <FaFan />, title: "Industrial Fans & Blowers" },
  { icon: <FaWater />, title: "Centrifugal & Slurry Pumps" },
  { icon: <FaIndustry />, title: "Steel & Cement Plants" },
  { icon: <FaTools />, title: "Crushers, Mills & Mixers" },
  { icon: <FaBolt />, title: "Material Handling & Hoists" },
  { icon: <FaOilCan />, title: "Compressors & Processing Machinery" },
];

const faqData = [
  {
    question: "How does a Pin Bush coupling transmit power and torque?",
    answer:
      "Torque is transmitted through high-tensile steel bolts bolted directly to the mating flange. The resilient rubber bushes fitted around the pins cushion rotational movement, dampen torsional shock loads, and accommodate slight shaft misalignments.",
  },
  {
    question: "What materials are used for Flexocon Pin Bush flanges?",
    answer:
      "Standard flanges are precision-machined from high-grade cast iron (FG 200/260). For demanding applications subjected to heavy impact or reversing loads, Flexocon offers cast steel flanges.",
  },
  {
    question:
      "What is the standard rating range for Flexocon Pin Bush couplings?",
    answer:
      "We offer 20 standard models with capacities ranging from 0.81 kW up to 249 kW at 100 RPM, accommodating shaft diameters up to severe industrial drive scales.",
  },
  {
    question:
      "Can Flexocon supply Pin Bush couplings with integrated Brake Drums?",
    answer:
      "Yes. Flexocon manufactures Brake Drum-cum-Flexible Couplings in various brake drum diameters suited for crane hoists, winches, conveyors, and mechanical shoe/thruster braking systems.",
  },
  {
    question: "Do Pin Bush couplings require routine lubrication?",
    answer:
      "No. Pin Bush couplings operate without lubrication. Maintenance is limited to occasional visual inspection of the rubber bushes.",
  },
  {
    question: "Can worn bushes be replaced without shifting the motors?",
    answer:
      "Yes. The high-tensile pins can be unfastened and slid out to replace worn rubber bushes without disturbing the alignment of the connected machinery.",
  },
];

const whyFlexocon = [
  "20 precision-engineered standard Pin Bush models",
  "Power ratings spanning 0.81 kW to 249 kW at 100 RPM",
  "High-grade cast iron flanges with balanced geometry",
  "Cast steel flange options for high stress applications",
  "Standard & custom brake drum diameters available",
  "Zero lubrication and reduced maintenance costs",
  "Easy in-situ replacement of rubber bushes",
  "Cushioned drive dampens torsional shock & vibration",
  "Bores machined to custom tolerances and keyways",
  "Over 25 years of engineering manufacturing expertise",
];

const gallery = [
  {
    src: asset("assets/pinbush_coupling.png"),
    title: "Pin Bush Flexible Coupling - Full Assembly",
  },
  {
    src: asset("assets/images/pbtc/brake-drum-coupling.jpg"),
    title: "Brake Drum-cum-Flexible Coupling",
  },
  {
    src: asset("assets/images/pbtc/pin-bush-detail.jpg"),
    title: "High-Tensile Pins & Rubber Bush Assembly",
  },
  {
    src: asset("assets/images/pbtc/custom-coupling.jpg"),
    title: "Custom Cast Steel Pin Bush Coupling",
  },
];

// ─── Main Component ───────────────────────────────────────────
const PinBushCoupling = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const openLightbox = (index) => setLightbox({ open: true, index });
  const closeLightbox = () => setLightbox({ open: false, index: 0 });

  const previousImage = () => {
    setLightbox((current) => ({
      ...current,
      index: (current.index - 1 + gallery.length) % gallery.length,
    }));
  };

  const nextImage = () => {
    setLightbox((current) => ({
      ...current,
      index: (current.index + 1) % gallery.length,
    }));
  };

  useEffect(() => {
    document.body.style.overflow = lightbox.open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox.open]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!lightbox.open) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") previousImage();
      if (event.key === "ArrowRight") nextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox.open]);

  return (
    <div className="pbc">
      {/* ═══════════════ Hero Section ═══════════════ */}
      <section className="pbc__hero">
        <div
          className="pbc__hero-background"
          style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
        />
        <div className="pbc__hero-overlay" />

        <div className="pbc__hero-container">
          <div className="pbc__hero-grid">
            {/* Left Column: Text & Actions */}
            <div className="pbc__hero-content">
              <nav
                className="pbc__breadcrumb pbc__hero-animate pbc__hero-animate--1"
                aria-label="Breadcrumb"
              >
                <Link to="/products">Products</Link>
                <FaChevronRight />
                <span>Mechanical Power Transmission</span>
                <FaChevronRight />
                <span>Pin Bush Coupling</span>
              </nav>

              <span className="pbc__hero-eyebrow pbc__hero-animate pbc__hero-animate--2">
                Cushioned Power Transmission Solutions
              </span>

              <h1 className="pbc__hero-title pbc__hero-animate pbc__hero-animate--3">
                Pin Bush
                <span>Flexible Couplings</span>
              </h1>

              <p className="pbc__hero-description pbc__hero-animate pbc__hero-animate--4">
                Reliable cushioned-drive couplings transmitting torque through
                high-tensile pins and rubber bushes to absorb vibration,
                accommodate slight shaft misalignment, and protect equipment
                from sudden shock loads.
              </p>

              <div className="pbc__hero-actions pbc__hero-animate pbc__hero-animate--5">
                <Link
                  to="/contact"
                  className="pbc__button pbc__button--primary"
                >
                  <FaPhoneAlt />
                  Request a Quote
                </Link>

                <a
                  href={asset("assets/brochure/brochure.pdf")}
                  download
                  className="pbc__button pbc__button--outline"
                >
                  <FaFileDownload />
                  Download Brochure
                </a>
              </div>

              <div className="pbc__hero-chips pbc__hero-animate pbc__hero-animate--6">
                <div className="pbc__hero-chip">
                  <FaCog />
                  20 Standard Models
                </div>
                <div className="pbc__hero-chip">
                  <FaBolt />
                  0.81–249 kW at 100 RPM
                </div>
                <div className="pbc__hero-chip">
                  <FaShieldAlt />
                  Cushioned Drive Protection
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="pbc__hero-visual pbc__hero-animate pbc__hero-animate--visual">
              <div className="pbc__hero-stage">
                <div className="pbc__hero-glow-ring" />
                <div className="pbc__hero-orbit-ring" />

                <div className="pbc__hero-image-wrap">
                  <img
                    src={PIN_BUSH_IMAGE}
                    alt="Flexocon Pin Bush Flexible Coupling Assembly"
                    className="pbc__hero-product-img"
                  />
                </div>

                {/* Floating Highlight Badge: Top */}
                <div className="pbc__hero-badge pbc__hero-badge--top">
                  <div className="pbc__hero-badge-icon">
                    <FaAward />
                  </div>
                  <div className="pbc__hero-badge-text">
                    <strong>IS / DIN Standard</strong>
                    <small>High-Grade FG 200/260 Cast Iron</small>
                  </div>
                </div>

                {/* Floating Highlight Badge: Bottom */}
                <div className="pbc__hero-badge pbc__hero-badge--bottom">
                  <div className="pbc__hero-badge-icon">
                    <FaBan />
                  </div>
                  <div className="pbc__hero-badge-text">
                    <strong>100% Lubrication Free</strong>
                    <small>Zero Maintenance Hub Assembly</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ Construction Cards (3-Box Fitted) ═══════════════ */}
      <section className="pbc__construction">
        <div className="pbc__container">
          <div className="pbc__construction-grid">
            {constructionParts.map((part, index) => (
              <Reveal key={part.title} direction="up" delay={index * 90}>
                <article className="pbc__construction-card">
                  <span className="pbc__construction-number">
                    {part.number}
                  </span>
                  <div className="pbc__construction-icon">{part.icon}</div>
                  <h2 className="pbc__construction-title">{part.title}</h2>
                  <p className="pbc__construction-text">{part.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Pin Bush Overview ═══════════════ */}
      <section className="pbc__overview">
        <div className="pbc__container">
          <div className="pbc__overview-row">
            <Reveal direction="left" className="pbc__overview-media-wrap">
              <div className="pbc__overview-media">
                <img
                  src={PIN_BUSH_IMAGE}
                  alt="Flexocon Pin Bush flexible coupling"
                  loading="lazy"
                />
                <div className="pbc__overview-badge">
                  <strong>20</strong>
                  <span>Standard Models</span>
                </div>
                <div className="pbc__overview-line" />
              </div>
            </Reveal>

            <Reveal
              direction="right"
              delay={130}
              className="pbc__overview-content-wrap"
            >
              <div className="pbc__overview-content">
                <span className="pbc__section-tag">Pin Bush Coupling</span>

                <h2 className="pbc__section-title">
                  Cushioned Drive for Reliable Torque Transmission
                </h2>

                <p className="pbc__paragraph">
                  Flexocon Pin Bush type flexible couplings are engineered for
                  dependable, cushioned power transmission. Torque is
                  transmitted through <strong>high-tensile steel bolts</strong>{" "}
                  fitted into specially manufactured elastomer bushes.
                </p>

                <p className="pbc__paragraph">
                  The special rubber compound in the bushes absorbs torsional
                  vibrations and dampens shock loads caused by motor pulses or
                  sudden resistance changes. The flanges are cast from{" "}
                  <strong>high-grade cast iron</strong>, with cast steel options
                  available for severe applications.
                </p>

                <p className="pbc__paragraph">
                  Flexocon manufactures <strong>20 standard models</strong> of
                  Pin Bush couplings spanning ratings from{" "}
                  <strong>0.81 kW to 249 kW at 100 RPM</strong>.
                </p>

                <div className="pbc__quote">
                  <FaQuoteLeft />
                  <p>
                    Flexocon also manufactures Pin Bush Brake Drum-cum-Flexible
                    Couplings with tailored drum diameters to suit standard and
                    custom braking mechanisms.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ Features ═══════════════ */}
      <section className="pbc__features">
        <div className="pbc__container">
          <Reveal direction="up">
            <div className="pbc__section-heading">
              <span className="pbc__section-tag">Product Advantages</span>
              <h2 className="pbc__section-title">Features &amp; Benefits</h2>
              <p className="pbc__section-subtitle">
                Engineered for maximum reliability, low operational maintenance,
                and seamless industrial integration.
              </p>
            </div>
          </Reveal>

          <div className="pbc__features-grid">
            {pinBushFeatures.map((feature, index) => (
              <Reveal key={feature.title} direction="up" delay={index * 70}>
                <article className="pbc__feature-card">
                  <div className="pbc__feature-icon">{feature.icon}</div>
                  <div className="pbc__feature-body">
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                  <span className="pbc__feature-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Product Range ═══════════════ */}
      <section className="pbc__range">
        <div className="pbc__container">
          <Reveal direction="up">
            <div className="pbc__section-heading">
              <span className="pbc__section-tag">Product Range</span>
              <h2 className="pbc__section-title">
                Pin Bush Coupling Configurations
              </h2>
              <p className="pbc__section-subtitle">
                Available in standard, brake drum, and cast steel variants to
                match diverse drivetrain engineering needs.
              </p>
            </div>
          </Reveal>

          <div className="pbc__range-grid">
            {couplingRange.map((item, index) => (
              <Reveal key={item.title} direction="up" delay={index * 90}>
                <article className="pbc__range-card">
                  <div className="pbc__range-top">
                    <span className="pbc__range-number">{item.number}</span>
                    <span className="pbc__range-tag">{item.tag}</span>
                  </div>

                  <div className="pbc__range-icon">
                    {index === 0 && <FaBolt />}
                    {index === 1 && <FaCog />}
                    {index === 2 && <FaIndustry />}
                    {index === 3 && <FaTools />}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Specifications ═══════════════ */}
      <section className="pbc__specifications">
        <div className="pbc__container">
          <Reveal direction="up">
            <div className="pbc__section-heading">
              <span className="pbc__section-tag">Technical Data</span>
              <h2 className="pbc__section-title">Technical Specifications</h2>
              <p className="pbc__section-subtitle">
                Comprehensive engineering and material specifications for
                Flexocon Pin Bush couplings.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="pbc__specification-card">
              <div className="pbc__specification-header">
                <div>
                  <span>Engineering Parameters</span>
                  <h3 style={{ color: "white" }}>
                    Pin Bush Flexible Coupling Data
                  </h3>
                </div>
                <FaBolt />
              </div>

              <div className="pbc__table-wrap">
                <table className="pbc__table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Specification Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pinBushSpecifications.map((specification) => (
                      <tr key={specification.label}>
                        <td>{specification.label}</td>
                        <td>{specification.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={150}>
            <p className="pbc__specification-note">
              <FaCheckCircle />
              Selection is based on operating speed, transmitted kW, motor frame
              shaft size, duty factor, and brake requirements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ Applications ═══════════════ */}
      <section className="pbc__applications">
        <div className="pbc__container">
          <Reveal direction="up">
            <div className="pbc__section-heading">
              <span className="pbc__section-tag">Industrial Uses</span>
              <h2 className="pbc__section-title">Typical Applications</h2>
              <p className="pbc__section-subtitle">
                Proven performance across severe continuous-duty industrial
                power transmission lines.
              </p>
            </div>
          </Reveal>

          <div className="pbc__application-grid">
            {applications.map((application, index) => (
              <Reveal key={application.title} direction="up" delay={index * 55}>
                <article className="pbc__application-card">
                  <span className="pbc__application-icon">
                    {application.icon}
                  </span>
                  <h3>{application.title}</h3>
                  <FaArrowRight className="pbc__application-arrow" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="pbc__faq">
        <div className="pbc__container">
          <div className="pbc__faq-layout">
            <Reveal direction="left">
              <div className="pbc__faq-introduction">
                <span className="pbc__section-tag">Common Questions</span>
                <h2 className="pbc__section-title">
                  Frequently Asked Questions
                </h2>
                <p className="pbc__paragraph">
                  Need clarity on torque ratings, pin arrangement, brake drum
                  options, or sizing? Find quick answers here.
                </p>

                <Link to="/contact" className="pbc__faq-contact">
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
              <div className="pbc__faq-list">
                {faqData.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <article
                      key={faq.question}
                      className={`pbc__faq-item ${
                        isOpen ? "pbc__faq-item--open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="pbc__faq-question"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.question}</span>
                        <span className="pbc__faq-control">
                          {isOpen ? <FaMinus /> : <FaPlus />}
                        </span>
                      </button>

                      <div className="pbc__faq-answer-wrap">
                        <p className="pbc__faq-answer">{faq.answer}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ Why Flexocon ═══════════════ */}
      <section className="pbc__why">
        <div className="pbc__container">
          <div className="pbc__why-layout">
            <Reveal direction="left">
              <div className="pbc__why-introduction">
                <span className="pbc__section-tag">The Flexocon Edge</span>
                <h2 className="pbc__section-title">
                  Engineered for Industrial Endurance
                </h2>
                <p className="pbc__paragraph">
                  With over two decades of engineering manufacturing, Flexocon
                  Pin Bush couplings provide rock-solid reliability across the
                  nation.
                </p>

                <div className="pbc__why-highlight">
                  <FaStar />
                  <div>
                    <strong>20+</strong>
                    <span>Standard Pin Bush Models</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="pbc__why-list">
                {whyFlexocon.map((item, index) => (
                  <div className="pbc__why-item" key={item}>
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

      {/* ═══════════════ Gallery ═══════════════ */}
      <section className="pbc__gallery">
        <div className="pbc__container">
          <Reveal direction="up">
            <div className="pbc__section-heading">
              <span className="pbc__section-tag">Product Gallery</span>
              <h2 className="pbc__section-title">Pin Bush Showcase</h2>
              <p className="pbc__section-subtitle">
                Explore Pin Bush coupling variants, precision pins, and brake
                drum configurations.
              </p>
            </div>
          </Reveal>

          <div className="pbc__gallery-grid">
            {gallery.map((image, index) => (
              <Reveal key={image.src} direction="up" delay={index * 80}>
                <button
                  type="button"
                  className="pbc__gallery-item"
                  onClick={() => openLightbox(index)}
                  aria-label={`Open image: ${image.title}`}
                >
                  <img src={image.src} alt={image.title} loading="lazy" />
                  <span className="pbc__gallery-overlay">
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

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="pbc__cta">
        <div className="pbc__container">
          <Reveal direction="up">
            <div className="pbc__cta-box">
              <div className="pbc__cta-icon">
                <FaCog />
              </div>

              <div className="pbc__cta-content">
                <span>Looking for the Right Pin Bush Coupling?</span>
                <h2>Get Sizing &amp; Pricing Assistance</h2>
                <p>
                  Share your motor kW, operating RPM, and shaft diameters. Our
                  technical team will recommend the ideal coupling model.
                </p>
              </div>

              <Link to="/contact" className="pbc__button pbc__button--white">
                <FaPhoneAlt />
                Contact Us
                <FaArrowRight />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ Lightbox ═══════════════ */}
      {lightbox.open && (
        <div
          className="pbc__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Product image gallery"
          onClick={closeLightbox}
        >
          <div
            className="pbc__lightbox-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="pbc__lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image"
            >
              <FaTimes />
            </button>

            <button
              type="button"
              className="pbc__lightbox-navigation pbc__lightbox-navigation--previous"
              onClick={previousImage}
              aria-label="Previous image"
            >
              &#8249;
            </button>

            <img
              src={gallery[lightbox.index].src}
              alt={gallery[lightbox.index].title}
              className="pbc__lightbox-image"
            />

            <button
              type="button"
              className="pbc__lightbox-navigation pbc__lightbox-navigation--next"
              onClick={nextImage}
              aria-label="Next image"
            >
              &#8250;
            </button>

            <div className="pbc__lightbox-caption">
              <strong>{gallery[lightbox.index].title}</strong>
              <span>
                {lightbox.index + 1} / {gallery.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PinBushCoupling;
