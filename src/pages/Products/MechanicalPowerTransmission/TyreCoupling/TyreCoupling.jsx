import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowsAltH,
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
import "./TyreCoupling.css";

const BASE = import.meta.env.BASE_URL || "/";
const asset = (path) => {
  const clean = path.startsWith("/") ? path.slice(1) : path;
  const base = BASE.endsWith("/") ? BASE : BASE + "/";
  return base + clean;
};

// ─── Image Assets ─────────────────────────────────────────────
const HERO_IMAGE = asset("assets/images/pbtc/pbtc-hero.jpg");
const TYRE_IMAGE = asset("assets/tyre_flexible_coupling.png");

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
        "tc__reveal",
        `tc__reveal--${direction}`,
        visible ? "tc__reveal--visible" : "",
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

// ─── Tyre Coupling Data ───────────────────────────────────────
const constructionParts = [
  {
    number: "01",
    icon: <FaSyncAlt />,
    title: "Reinforced Tyre Body",
    description:
      "A high-grade synthetic elastomer carcass reinforced with multi-ply synthetic cord plies that flexes dynamically under load.",
  },
  {
    number: "02",
    icon: <FaCog />,
    title: "Precision Clamping Flanges",
    description:
      "Heavy-duty cast iron or forged steel clamping rings securely lock the tyre bead into the hub assembly without slippage.",
  },
  {
    number: "03",
    icon: <FaTools />,
    title: "Taper Lock & Bored Hubs",
    description:
      "Available with quick-mount taper lock bushes or custom pilot-bored hubs with standard keyways for fast installation.",
  },
  {
    number: "04",
    icon: <FaCompressArrowsAlt />,
    title: "Spacer & Flywheel Variants",
    description:
      "Spacer variants permit direct pump servicing without moving shafts; flywheel-mount options suit engine drives.",
  },
];

const tyreFeatures = [
  {
    icon: <FaCompressArrowsAlt />,
    title: "High Misalignment Accommodation",
    text: "Simultaneously accommodates substantial angular, parallel, and axial shaft misalignments without inducing high bearing stresses.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Severe Shock Load Isolation",
    text: "Torsional flexibility dampens harsh cyclic torque fluctuations and shields motors, pumps, and gearboxes from damage.",
  },
  {
    icon: <FaTools />,
    title: "Quick In-Situ Replacement",
    text: "The flexible tyre can be unbolted and replaced radially in minutes without moving motors, pumps, or disturbing shaft alignment.",
  },
  {
    icon: <FaBan />,
    title: "Zero Lubrication Needed",
    text: "Completely lubrication-free dry operation cuts maintenance downtime and provides a clean, eco-friendly drive setup.",
  },
  {
    icon: <FaSyncAlt />,
    title: "Torsional Vibration Attenuation",
    text: "Absorbs resonant frequencies and prevents torsional vibration transfer between driving and driven machinery.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Visual Wear Inspection",
    text: "The external tyre body allows continuous visual inspection of element condition during routine plant walkthroughs.",
  },
];

const couplingRange = [
  {
    number: "01",
    tag: "Standard",
    title: "Standard Bored Tyre Coupling",
    description:
      "Supplied with plain pilot bores or custom finish-machined bores and keyways for permanent industrial installations.",
  },
  {
    number: "02",
    tag: "Quick Mount",
    title: "Taper Lock Bush Tyre Coupling",
    description:
      "Designed for fast fitting and easy removal on standard shaft diameters with commercially available taper bushes.",
  },
  {
    number: "03",
    tag: "Pump Service",
    title: "Spacer Tyre Flexible Coupling",
    description:
      "Spacer assembly enables mechanical seal and pump impeller removal without relocating connected motor shafts.",
  },
  {
    number: "04",
    tag: "Engine Mount",
    title: "Flywheel & Special Flange Variants",
    description:
      "Engineered to bolt directly to internal combustion engine flywheels and heavy industrial power takeoff shafts.",
  },
];

const tyreSpecifications = [
  { label: "Coupling Category", value: "Highly Flexible Rubber Tyre Coupling" },
  {
    label: "Flexible Core Element",
    value: "Cord-Reinforced Natural / Synthetic Elastomer",
  },
  {
    label: "Max Parallel Misalignment",
    value: "Up to 3.0 mm (Model Dependent)",
  },
  { label: "Max Angular Misalignment", value: "Up to 4.0° (Model Dependent)" },
  {
    label: "Max End Float / Axial Travel",
    value: "Up to 8.0 mm (Model Dependent)",
  },
  { label: "Lubrication", value: "100% Lubrication Free" },
  {
    label: "Damping Characteristic",
    value: "Torsional Vibration & Shock Damping",
  },
  {
    label: "Mounting Configurations",
    value: "Direct Bore, Taper Lock Bush, Spacer Type",
  },
  {
    label: "Element Replacement",
    value: "Radial Replacement (Zero Equipment Shift)",
  },
];

const applications = [
  { icon: <FaWater />, title: "Centrifugal & Slurry Pumps" },
  { icon: <FaOilCan />, title: "Industrial Compressors" },
  { icon: <FaTools />, title: "Crushers, Mills & Shredders" },
  { icon: <FaCubes />, title: "Heavy Conveyor Drives" },
  { icon: <FaFan />, title: "Mine & Tunnel Ventilation Fans" },
  { icon: <FaIndustry />, title: "Rolling Mills & Processing Lines" },
  { icon: <FaBolt />, title: "Diesel & Gas Generator Sets" },
  { icon: <FaCog />, title: "Agitators, Mixers & Blenders" },
];

const faqData = [
  {
    question: "What misalignments can a Flexocon Tyre Coupling handle?",
    answer:
      "Under normal operating conditions, Flexocon Tyre Couplings accommodate parallel misalignment up to 3 mm, angular misalignment up to 4°, and axial end float up to 8 mm. This makes them ideal for equipment with flexible foundation mountings.",
  },
  {
    question: "How does the flexible tyre reduce drivetrain stress?",
    answer:
      "The multi-ply cord-reinforced elastomer tyre flexes under torsional spikes, dampening initial shock loads and absorbing peak impulses before they reach motor or gearbox bearings.",
  },
  {
    question: "Does the machinery need to be shifted to replace a worn tyre?",
    answer:
      "No. One of the main advantages of a tyre coupling is radial replacement: loosen the clamping screws, peel off the flexible tyre, insert the new one, and tighten. The driving and driven shafts remain completely undisturbed.",
  },
  {
    question: "Do Tyre Couplings need regular grease or oil lubrication?",
    answer:
      "No, Tyre Couplings operate completely dry without any lubrication, making them clean, low maintenance, and safe for harsh outdoor and dusty environments.",
  },
  {
    question: "What are Spacer Tyre Couplings used for?",
    answer:
      "Spacer Tyre Couplings are primarily installed on centrifugal pumps. The spacer creates a gap that lets maintenance crews service mechanical seals and pump impellers without having to unbolt and shift the motor.",
  },
  {
    question: "Can Tyre Couplings be used with Diesel Engines?",
    answer:
      "Yes. Flexocon supplies flywheel-mounted tyre couplings engineered to handle cyclic torque pulsations from internal combustion engines.",
  },
];

const whyFlexocon = [
  "Accommodates up to 4° angular shaft misalignment",
  "Tolerates up to 3 mm parallel shaft displacement",
  "Compensates for up to 8 mm axial shaft end float",
  "High-tensile cord-reinforced tyre carcass",
  "Taper lock and finished bore hub variants available",
  "Radial in-situ tyre replacement without moving hubs",
  "Zero grease, zero oil, zero maintenance",
  "Isolates motor bearings from shock and vibration",
  "Pump spacer variants for rapid seal servicing",
  "Backed by Flexocon's 25+ years of coupling expertise",
];

const gallery = [
  {
    src: asset("assets/tyre_flexible_coupling.png"),
    title: "Tyre Flexible Coupling - Complete Assembly",
  },
  {
    src: asset("assets/images/pbtc/tyre-element-detail.jpg"),
    title: "Cord-Reinforced Elastomer Tyre Element",
  },
  {
    src: asset("assets/images/pbtc/tyre-coupling.jpg"),
    title: "Heavy-Duty Clamping Hub Configuration",
  },
  {
    src: asset("assets/images/pbtc/custom-coupling.jpg"),
    title: "Spacer Type Tyre Coupling for Pumps",
  },
];

// ─── Main Component ───────────────────────────────────────────
const TyreCoupling = () => {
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
    <div className="tc">
      {/* ═══════════════ Hero Section ═══════════════ */}
      <section className="tc__hero">
        <div
          className="tc__hero-background"
          style={{ backgroundImage: `url("${HERO_IMAGE}")` }}
        />
        <div className="tc__hero-overlay" />

        <div className="tc__hero-container">
          <div className="tc__hero-grid">
            {/* Left Column: Text & Actions */}
            <div className="tc__hero-content">
              <nav
                className="tc__breadcrumb tc__hero-animate tc__hero-animate--1"
                aria-label="Breadcrumb"
              >
                <Link to="/products">Products</Link>
                <FaChevronRight />
                <span>Mechanical Power Transmission</span>
                <FaChevronRight />
                <span>Tyre Coupling</span>
              </nav>

              <span className="tc__hero-eyebrow tc__hero-animate tc__hero-animate--2">
                High Misalignment &amp; Shock Absorption
              </span>

              <h1 className="tc__hero-title tc__hero-animate tc__hero-animate--3">
                Tyre Flexible
                <span>Couplings</span>
              </h1>

              <p className="tc__hero-description tc__hero-animate tc__hero-animate--4">
                Highly flexible rubber tyre couplings engineered to accommodate
                severe angular, parallel, and axial shaft misalignments while
                dampening torsional vibrations and isolating heavy impact loads.
              </p>

              <div className="tc__hero-actions tc__hero-animate tc__hero-animate--5">
                <Link to="/contact" className="tc__button tc__button--primary">
                  <FaPhoneAlt />
                  Request a Quote
                </Link>

                <a
                  href={asset("assets/brochure/brochure.pdf")}
                  download
                  className="tc__button tc__button--outline"
                >
                  <FaFileDownload />
                  Download Brochure
                </a>
              </div>

              <div className="tc__hero-chips tc__hero-animate tc__hero-animate--6">
                <div className="tc__hero-chip">
                  <FaCompressArrowsAlt />
                  Up to 4° Angular Tolerance
                </div>
                <div className="tc__hero-chip">
                  <FaArrowsAltH />
                  Up to 3 mm Parallel
                </div>
                <div className="tc__hero-chip">
                  <FaSyncAlt />
                  Up to 8 mm End Float
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="tc__hero-visual tc__hero-animate tc__hero-animate--visual">
              <div className="tc__hero-stage">
                <div className="tc__hero-glow-ring" />
                <div className="tc__hero-orbit-ring" />

                <div className="tc__hero-image-wrap">
                  <img
                    src={TYRE_IMAGE}
                    alt="Flexocon Tyre Flexible Coupling Assembly"
                    className="tc__hero-product-img"
                  />
                </div>

                {/* Floating Highlight Badge: Top */}
                <div className="tc__hero-badge tc__hero-badge--top">
                  <div className="tc__hero-badge-icon">
                    <FaCompressArrowsAlt />
                  </div>
                  <div className="tc__hero-badge-text">
                    <strong>High Misalignment</strong>
                    <small>Up to 4° Angular &amp; 3 mm Parallel</small>
                  </div>
                </div>

                {/* Floating Highlight Badge: Bottom */}
                <div className="tc__hero-badge tc__hero-badge--bottom">
                  <div className="tc__hero-badge-icon">
                    <FaTools />
                  </div>
                  <div className="tc__hero-badge-text">
                    <strong>Radial Replacement</strong>
                    <small>In-Situ Swap Without Moving Hubs</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ Construction Cards ═══════════════ */}
      <section className="tc__construction">
        <div className="tc__container">
          <div className="tc__construction-grid">
            {constructionParts.map((part, index) => (
              <Reveal key={part.title} direction="up" delay={index * 90}>
                <article className="tc__construction-card">
                  <span className="tc__construction-number">{part.number}</span>
                  <div className="tc__construction-icon">{part.icon}</div>
                  <h2 className="tc__construction-title">{part.title}</h2>
                  <p className="tc__construction-text">{part.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Tyre Overview ═══════════════ */}
      <section className="tc__overview">
        <div className="tc__container">
          <div className="tc__overview-row tc__overview-row--reverse">
            <Reveal direction="right" className="tc__overview-media-wrap">
              <div className="tc__overview-media">
                <img
                  src={TYRE_IMAGE}
                  alt="Flexocon Tyre flexible coupling"
                  loading="lazy"
                />
                <div className="tc__overview-badge tc__overview-badge--tyre">
                  <strong>4°</strong>
                  <span>Angular Tolerance</span>
                </div>
                <div className="tc__overview-line" />
              </div>
            </Reveal>

            <Reveal
              direction="left"
              delay={130}
              className="tc__overview-content-wrap"
            >
              <div className="tc__overview-content">
                <span className="tc__section-tag">Tyre Coupling</span>

                <h2 className="tc__section-title">
                  Flexible Protection for Misalignment and Shock Loads
                </h2>

                <p className="tc__paragraph">
                  The Flexocon Tyre coupling is primarily designed to
                  accommodate combination misalignments:{" "}
                  <strong>angular</strong>, <strong>parallel</strong>, and axial{" "}
                  <strong>end float</strong> simultaneously without generating
                  excessive bearing side-loads.
                </p>

                <p className="tc__paragraph">
                  Torsional vibration is absorbed and shock loads are minimized
                  by the tough flexing tyre body. Under normal operating
                  circumstances, the coupling can accommodate angular
                  misalignment up to <strong>4°</strong>, parallel misalignment
                  up to <strong>3 mm</strong>, and end float up to{" "}
                  <strong>8 mm</strong>.
                </p>

                <p className="tc__paragraph">
                  The durable flexing member cushions initial motor starting
                  torques, attenuates cyclic vibration, and considerably extends
                  the service life of connected drivetrains.
                </p>

                <div className="tc__quote">
                  <FaQuoteLeft />
                  <p>
                    The flexible body shields connected equipment while allowing
                    in-situ tyre element replacement without shifting motors or
                    pumps.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ Misalignment Data ═══════════════ */}
      <section className="tc__alignment">
        <div className="tc__alignment-pattern" />

        <div className="tc__container">
          <Reveal direction="up">
            <div className="tc__alignment-heading">
              <span>Flexocon Tyre Coupling</span>
              <h2>High Misalignment Tolerance</h2>
              <p>Operating capabilities under normal application conditions.</p>
            </div>
          </Reveal>

          <div className="tc__alignment-grid">
            <Reveal direction="up" delay={0}>
              <article className="tc__alignment-card">
                <FaArrowsAltH />
                <strong>3 mm</strong>
                <span>Parallel Misalignment</span>
              </article>
            </Reveal>

            <Reveal direction="up" delay={100}>
              <article className="tc__alignment-card">
                <FaSyncAlt />
                <strong>4°</strong>
                <span>Maximum Angular Misalignment</span>
              </article>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <article className="tc__alignment-card">
                <FaCompressArrowsAlt />
                <strong>8 mm</strong>
                <span>Maximum End Float</span>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ Features ═══════════════ */}
      <section className="tc__features">
        <div className="tc__container">
          <Reveal direction="up">
            <div className="tc__section-heading">
              <span className="tc__section-tag">Key Advantages</span>
              <h2 className="tc__section-title">Features &amp; Benefits</h2>
              <p className="tc__section-subtitle">
                Engineered for harsh operations where continuous misalignment,
                vibration, and shock require reliable isolation.
              </p>
            </div>
          </Reveal>

          <div className="tc__features-grid">
            {tyreFeatures.map((feature, index) => (
              <Reveal key={feature.title} direction="up" delay={index * 70}>
                <article className="tc__feature-card">
                  <div className="tc__feature-icon">{feature.icon}</div>
                  <div className="tc__feature-body">
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                  <span className="tc__feature-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Product Range ═══════════════ */}
      <section className="tc__range">
        <div className="tc__container">
          <Reveal direction="up">
            <div className="tc__section-heading">
              <span className="tc__section-tag">Product Configurations</span>
              <h2 className="tc__section-title">Tyre Coupling Variants</h2>
              <p className="tc__section-subtitle">
                From simple direct bores to taper lock bushes and pump spacer
                assemblies.
              </p>
            </div>
          </Reveal>

          <div className="tc__range-grid">
            {couplingRange.map((item, index) => (
              <Reveal key={item.title} direction="up" delay={index * 90}>
                <article className="tc__range-card">
                  <div className="tc__range-top">
                    <span className="tc__range-number">{item.number}</span>
                    <span className="tc__range-tag">{item.tag}</span>
                  </div>

                  <div className="tc__range-icon">
                    {index === 0 && <FaCog />}
                    {index === 1 && <FaTools />}
                    {index === 2 && <FaWater />}
                    {index === 3 && <FaBolt />}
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
      <section className="tc__specifications">
        <div className="tc__container">
          <Reveal direction="up">
            <div className="tc__section-heading">
              <span className="tc__section-tag">Engineering Data</span>
              <h2 className="tc__section-title">Technical Specifications</h2>
              <p className="tc__section-subtitle">
                Comprehensive ratings and operational characteristics for
                Flexocon Tyre flexible couplings.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="tc__specification-card">
              <div className="tc__specification-header tc__specification-header--dark">
                <div>
                  <span>Technical Data</span>
                  <h3 style={{ color: "#ffffff" }}>
                    Tyre Flexible Coupling Parameters
                  </h3>
                </div>
                <FaSyncAlt />
              </div>

              <div className="tc__table-wrap">
                <table className="tc__table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Specification Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tyreSpecifications.map((specification) => (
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
            <p className="tc__specification-note">
              <FaCheckCircle />
              Final selection depends on transmitted power, peak starting
              torque, operating speed, shaft diameters, and expected
              misalignment.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ Applications ═══════════════ */}
      <section className="tc__applications">
        <div className="tc__container">
          <Reveal direction="up">
            <div className="tc__section-heading">
              <span className="tc__section-tag">Industrial Uses</span>
              <h2 className="tc__section-title">Typical Applications</h2>
              <p className="tc__section-subtitle">
                Designed for high vibration environments, pulsating loads, and
                drives with intentional shaft misalignment.
              </p>
            </div>
          </Reveal>

          <div className="tc__application-grid">
            {applications.map((application, index) => (
              <Reveal key={application.title} direction="up" delay={index * 55}>
                <article className="tc__application-card">
                  <span className="tc__application-icon">
                    {application.icon}
                  </span>
                  <h3>{application.title}</h3>
                  <FaArrowRight className="tc__application-arrow" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="tc__faq">
        <div className="tc__container">
          <div className="tc__faq-layout">
            <Reveal direction="left">
              <div className="tc__faq-introduction">
                <span className="tc__section-tag">Common Inquiries</span>
                <h2 className="tc__section-title">
                  Frequently Asked Questions
                </h2>
                <p className="tc__paragraph">
                  Find answers regarding tyre replacement procedures,
                  misalignment limits, and pump spacer configurations.
                </p>

                <Link to="/contact" className="tc__faq-contact">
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
              <div className="tc__faq-list">
                {faqData.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <article
                      key={faq.question}
                      className={`tc__faq-item ${
                        isOpen ? "tc__faq-item--open" : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="tc__faq-question"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.question}</span>
                        <span className="tc__faq-control">
                          {isOpen ? <FaMinus /> : <FaPlus />}
                        </span>
                      </button>

                      <div className="tc__faq-answer-wrap">
                        <p className="tc__faq-answer">{faq.answer}</p>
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
      <section className="tc__why">
        <div className="tc__container">
          <div className="tc__why-layout">
            <Reveal direction="left">
              <div className="tc__why-introduction">
                <span className="tc__section-tag">The Flexocon Edge</span>
                <h2 className="tc__section-title">
                  Maximum Flexibility, Zero Maintenance
                </h2>
                <p className="tc__paragraph">
                  Flexocon tyre couplings offer an unbeatable combination of
                  torsional dampening, misalignment resilience, and minimal
                  plant downtime.
                </p>

                <div className="tc__why-highlight">
                  <FaStar />
                  <div>
                    <strong>4°</strong>
                    <span>Maximum Angular Tolerance</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120}>
              <div className="tc__why-list">
                {whyFlexocon.map((item, index) => (
                  <div className="tc__why-item" key={item}>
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
      <section className="tc__gallery">
        <div className="tc__container">
          <Reveal direction="up">
            <div className="tc__section-heading">
              <span className="tc__section-tag">Product Gallery</span>
              <h2 className="tc__section-title">Tyre Showcase</h2>
              <p className="tc__section-subtitle">
                Explore tyre elements, clamping assemblies, and spacer
                configurations.
              </p>
            </div>
          </Reveal>

          <div className="tc__gallery-grid">
            {gallery.map((image, index) => (
              <Reveal key={image.src} direction="up" delay={index * 80}>
                <button
                  type="button"
                  className="tc__gallery-item"
                  onClick={() => openLightbox(index)}
                  aria-label={`Open image: ${image.title}`}
                >
                  <img src={image.src} alt={image.title} loading="lazy" />
                  <span className="tc__gallery-overlay">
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
      <section className="tc__cta">
        <div className="tc__container">
          <Reveal direction="up">
            <div className="tc__cta-box">
              <div className="tc__cta-icon">
                <FaSyncAlt />
              </div>

              <div className="tc__cta-content">
                <span>Need High-Misalignment Protection?</span>
                <h2>Get a Customized Tyre Coupling Solution</h2>
                <p>
                  Send us your torque requirements and shaft sizes. Our
                  engineering team will provide the optimal model selection.
                </p>
              </div>

              <Link to="/contact" className="tc__button tc__button--white">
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
          className="tc__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Product image gallery"
          onClick={closeLightbox}
        >
          <div
            className="tc__lightbox-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="tc__lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image"
            >
              <FaTimes />
            </button>

            <button
              type="button"
              className="tc__lightbox-navigation tc__lightbox-navigation--previous"
              onClick={previousImage}
              aria-label="Previous image"
            >
              &#8249;
            </button>

            <img
              src={gallery[lightbox.index].src}
              alt={gallery[lightbox.index].title}
              className="tc__lightbox-image"
            />

            <button
              type="button"
              className="tc__lightbox-navigation tc__lightbox-navigation--next"
              onClick={nextImage}
              aria-label="Next image"
            >
              &#8250;
            </button>

            <div className="tc__lightbox-caption">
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

export default TyreCoupling;
