/**
 * Coastal Assurance design: editorial medical care, marine ink, sea-glass teal,
 * chalk surfaces, copper care signals, and privacy-safe profile windows.
 */
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Activity,
  Accessibility,
  Ambulance,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Cross,
  HeartPulse,
  House,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TestTube2,
  X,
} from "lucide-react";

const doctors = [
  {
    name: "Dr. Pushpak Das",
    specialty: "Internal Medicine",
    credential: "M.B.B.S. (Hons.) · MD (Gold Medalist) · C. Medicine",
    detail: "General medicine, adult wellness & chronic care",
    gender: "Male",
    initials: "PD",
    accent: "teal",
    schedule: "Monday — Saturday",
    hours: "6:30 PM",
    availability: "High",
    currentlyAvailable: true,
    emergency: true,
  },
  {
    name: "Dr. Rajashree Nandi",
    specialty: "Dermatology",
    credential: "MBBS · MD (Dermatology)",
    detail: "Skin health, dermatology consultations & care plans",
    gender: "Female",
    initials: "RN",
    accent: "copper",
    schedule: "Tuesday",
    hours: "5:00 PM",
    availability: "Moderate",
    currentlyAvailable: true,
    emergency: false,
  },
  {
    name: "Dr. Nirmalaya Mallick",
    specialty: "General Medicine",
    credential: "M.B.B.S. · MD (General Medicine)",
    detail: "Diabetes, thyroid, cardiac and pulmonary concerns",
    gender: "Male",
    initials: "NM",
    accent: "ink",
    schedule: "Monday · Tuesday · Saturday",
    hours: "10:30 AM",
    availability: "High",
    currentlyAvailable: true,
    emergency: true,
  },
  {
    name: "Dr. Subhankar Roy",
    specialty: "Medicine & Endocrinology",
    credential: "MBBS (Hons.) · MD (Medicine) · D.M. (Endocrinology)",
    detail: "Hormonal health, diabetes and metabolic medicine",
    gender: "Male",
    initials: "SR",
    accent: "teal",
    schedule: "Saturday",
    hours: "4:00 PM",
    availability: "Moderate",
    currentlyAvailable: true,
    emergency: false,
  },
  {
    name: "Dr. Soumyabrata Hati",
    specialty: "Neuropsychiatry",
    credential: "M.B.B.S. (Cal.) · M.D. Psychiatry",
    detail: "Neuropsychiatry, mental wellness and compassionate support",
    gender: "Male",
    initials: "SH",
    accent: "copper",
    schedule: "Saturday",
    hours: "11:00 AM",
    availability: "Limited",
    currentlyAvailable: false,
    emergency: false,
  },
  {
    name: "Dr. Abhishek Reja",
    specialty: "General Physician",
    credential: "MBBS, MD - General Medicine",
    detail:
      "Primary-care consultations, everyday wellness and preventive guidance",
    gender: "Male",
    initials: "AR",
    accent: "ink",
    schedule: "Wednesday · Thursday · Friday",
    hours: "10:00 AM",
    availability: "Moderate",
    currentlyAvailable: false,
    emergency: false,
  },
];

const services = [
  {
    title: "24-hour holter monitoring",
    summary: "Continuous cardiac insight for a clearer next step.",
    detail:
      "Portable rhythm monitoring can be arranged through the chamber. The front desk can explain preparation and reporting steps.",
    Icon: Activity,
  },
  {
    title: "Specialist doctors",
    summary: "Focused consultations, brought together under one roof.",
    detail:
      "Our listed specialists support clear next steps across a range of consultation needs. Please call ahead to confirm a doctor’s schedule.",
    Icon: Stethoscope,
  },
  {
    title: "Emergency medical service",
    summary: "A responsive line for moments that cannot wait.",
    detail:
      "For urgent guidance, call the chamber’s emergency line. For life-threatening emergencies, contact your local emergency service first.",
    Icon: Ambulance,
  },
  {
    title: "Blood test & ECG",
    summary: "Essential diagnostics with a calm, guided process.",
    detail:
      "Diagnostic support can be coordinated with guidance from the chamber team. Ask the desk about preparation and availability.",
    Icon: TestTube2,
  },
  {
    title: "Physiotherapy",
    summary: "Rebuild comfort, strength, and confidence in movement.",
    detail:
      "Physiotherapy support is focused on guided movement, recovery, and confidence in daily activity. Contact the chamber for availability.",
    Icon: Accessibility,
  },
  {
    title: "Home call service",
    summary: "Professional support that can meet you where you are.",
    detail:
      "Home-call availability is coordinated by the front desk and depends on the care need and schedule. Please call to discuss your request.",
    Icon: House,
  },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#top"
      className={`brand ${compact ? "brand--compact" : ""}`}
      aria-label="Relife Health Care home"
    >
      <span className="brand-mark">
        <img src="/manus-storage/relife-mark_923ba749.png" alt="" />
      </span>
      <span className="brand-copy">
        <strong>RELIFE</strong>
        <small>HEALTH CARE</small>
      </span>
    </a>
  );
}

function CareTrace({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`care-trace ${light ? "care-trace--light" : ""}`}
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [specialty, setSpecialty] = useState("All specialties");
  const [availability, setAvailability] = useState("All availability");
  const [quickOpen, setQuickOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState(1);
  const [filterNonce, setFilterNonce] = useState(0);
  const [openService, setOpenService] = useState<string | null>(null);

  useEffect(() => {
    const setScrollPosition = () =>
      document.documentElement.style.setProperty(
        "--page-scroll",
        `${window.scrollY}px`
      );
    setScrollPosition();
    window.addEventListener("scroll", setScrollPosition, { passive: true });
    return () => window.removeEventListener("scroll", setScrollPosition);
  }, []);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -4% 0px" }
    );
    document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));
    const revealVisibleServiceCards = () => {
      document
        .querySelectorAll<HTMLElement>(".service-reveal")
        .forEach(card => {
          const { top, bottom } = card.getBoundingClientRect();
          if (bottom > 0 && top < window.innerHeight * 0.98)
            card.classList.add("is-visible");
        });
    };
    const fallbackTimer = window.setTimeout(revealVisibleServiceCards, 120);
    window.addEventListener("scroll", revealVisibleServiceCards, {
      passive: true,
    });
    return () => {
      reveal.disconnect();
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", revealVisibleServiceCards);
    };
  }, []);

  const filteredDoctors = useMemo(
    () =>
      doctors.filter(
        doctor =>
          (specialty === "All specialties" || doctor.specialty === specialty) &&
          (availability === "All availability" ||
            (availability === "Currently available"
              ? doctor.currentlyAvailable
              : availability === "Emergency service"
                ? doctor.emergency
                : doctor.availability === availability))
      ),
    [specialty, availability]
  );
  const specialties = [
    "All specialties",
    ...Array.from(new Set(doctors.map(doctor => doctor.specialty))),
  ];
  const availabilityOptions = [
    "All availability",
    "Currently available",
    "High",
    "Moderate",
    "Limited",
    "Emergency service",
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const updateSpecialty = (value: string) => {
    setSpecialty(value);
    setFilterNonce(nonce => nonce + 1);
  };
  const updateAvailability = (value: string) => {
    setAvailability(value);
    setFilterNonce(nonce => nonce + 1);
  };
  const toggleService = (title: string) =>
    setOpenService(open => (open === title ? null : title));

  return (
    <div className="site-shell" id="top">
      <div className="top-strip">
        <span>
          <span className="status-dot" /> Open for appointments today
        </span>
        <span>Serampore · West Bengal</span>
      </div>
      <header className={`site-header ${menuOpen ? "is-open" : ""}`}>
        <div className="header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            <button onClick={() => scrollTo("care")}>Our care</button>
            <button onClick={() => scrollTo("doctors")}>Specialists</button>
            <button onClick={() => scrollTo("visit")}>Visit us</button>
          </nav>
          <div className="header-actions">
            <a className="header-call" href="tel:+919831886757">
              <Phone size={15} /> <span>98318 86757</span>
            </a>
            <button
              className="menu-button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
            <button
              className="button button--copper button--small"
              onClick={() => scrollTo("visit")}
            >
              Book a visit <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-nav">
            <button onClick={() => scrollTo("care")}>Our care</button>
            <button onClick={() => scrollTo("doctors")}>Specialists</button>
            <button onClick={() => scrollTo("visit")}>Visit us</button>
          </div>
        )}
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy reveal">
            <p className="eyebrow">
              <span className="eyebrow-line" /> Your health, our promise
            </p>
            <h1>
              A steadier way to look after <em>your health.</em>
            </h1>
            <p className="hero-intro">
              Specialist medical care, everyday wellness support, and a chamber
              that makes the next step feel clear.
            </p>
            <div className="hero-actions">
              <button
                className="button button--copper"
                onClick={() => scrollTo("visit")}
              >
                Find your doctor <ArrowUpRight size={18} />
              </button>
              <button className="text-link" onClick={() => scrollTo("care")}>
                Explore our care <span>↓</span>
              </button>
            </div>
            <div className="hero-proof">
              <div className="proof-item">
                <ShieldCheck size={20} />
                <span>
                  <b>Privacy first</b>
                  <small>Photo-optional profiles</small>
                </span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <Clock3 size={20} />
                <span>
                  <b>Responsive support</b>
                  <small>Appointments by phone</small>
                </span>
              </div>
            </div>
          </div>
          <div className="hero-art reveal">
            <img
              src="/manus-storage/relife-hero-care-map_c895ffe4.png"
              alt="Abstract flowing healthcare lines and care map"
            />
            <div className="hero-art-overlay" />
            <div className="hero-art-note">
              <span className="care-signal">
                <HeartPulse size={16} />
              </span>
              <span>
                <b>Care, connected</b>
                <small>From first call to follow-up</small>
              </span>
            </div>
            <div className="hero-art-caption">RELIFE / 01</div>
          </div>
        </section>

        <section className="statement-section">
          <div className="section-marker">
            01 <span>Why Relife</span>
          </div>
          <div className="statement-content reveal">
            <p className="eyebrow">A more considered chamber</p>
            <h2>
              Good care starts with <span>being heard.</span>
            </h2>
            <p>
              We bring together dependable diagnostics, specialist attention,
              and practical support for the everyday moments that shape
              long-term wellbeing.
            </p>
            <button className="text-link" onClick={() => scrollTo("doctors")}>
              Meet the team <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="statement-detail reveal">
            <img
              src="/manus-storage/relife-care-detail_84f90222.png"
              alt="Sea-glass and chalk healthcare texture"
            />
            <div className="detail-badge">
              <Cross size={17} />
              <span>
                Health & wellness
                <br />
                support
              </span>
            </div>
          </div>
        </section>

        <section className="services-section" id="care">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">What we make easier</p>
              <h2>
                Care that meets
                <br />
                <em>the moment.</em>
              </h2>
            </div>
            <p className="section-heading-note">
              From first check-in to follow-up, our services are designed to
              make healthcare feel less complicated.
            </p>
          </div>
          <div className="services-layout">
            <div className="service-intro reveal">
              <span className="big-number">06</span>
              <p>
                Six core ways we support your health, your family, and your
                peace of mind.
              </p>
              <div className="service-line">
                <CareTrace />
              </div>
            </div>
            <div className="service-list">
              {services.map(({ title, summary, detail, Icon }, index) => {
                const isOpen = openService === title;
                return (
                  <article
                    className={`service-item service-reveal reveal ${isOpen ? "is-open" : ""}`}
                    key={title}
                    style={{ transitionDelay: `${index * 65}ms` }}
                  >
                    <div className="service-row">
                      <span className="service-index">0{index + 1}</span>
                      <div className="service-icon">
                        <Icon size={17} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3>{title}</h3>
                        <p>{summary}</p>
                      </div>
                      <button
                        className="service-more"
                        type="button"
                        onClick={() => toggleService(title)}
                        aria-expanded={isOpen}
                        aria-controls={`service-detail-${index}`}
                      >
                        <span>Learn more</span>
                        <ChevronDown size={16} />
                      </button>
                    </div>
                    <div
                      className="service-drawer"
                      id={`service-detail-${index}`}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div>
                        <p>{detail}</p>
                        <a href="tel:+919831886757">
                          Call the chamber <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="doctors-section" id="doctors">
          <div className="doctors-top">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">The chamber team</p>
                <h2>
                  Meet your
                  <br />
                  <em>care team.</em>
                </h2>
              </div>
              <p className="section-heading-note">
                Six profiles. Four currently available. Two by appointment. One
                shared belief: the best care is both clinically exact and deeply
                human.
              </p>
            </div>
            <div className="filter-stack">
              <label className="select-wrap">
                <span>Filter by expertise</span>
                <select
                  value={specialty}
                  onChange={event => updateSpecialty(event.target.value)}
                >
                  {specialties.map(item => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </label>
              <label className="select-wrap">
                <span>Sort by availability</span>
                <select
                  value={availability}
                  onChange={event => updateAvailability(event.target.value)}
                >
                  {availabilityOptions.map(item => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <ChevronDown size={16} />
              </label>
            </div>
            <p className="roster-status" aria-live="polite">
              Showing {filteredDoctors.length} of {doctors.length} profiles
              {availability === "Currently available"
                ? " · four currently available"
                : ""}
            </p>
          </div>
          <div className="doctor-grid doctor-grid--filtering" key={filterNonce}>
            {filteredDoctors.map((doctor, index) => (
              <article
                className={`doctor-card reveal doctor-card--${doctor.accent}`}
                key={doctor.name}
                style={{ transitionDelay: `${index * 60}ms` }}
                tabIndex={0}
              >
                <div className="doctor-portrait">
                  <div className="portrait-ring" />
                  <div className="portrait-silhouette">
                    <span>{doctor.initials}</span>
                  </div>
                  <span className="portrait-status">PFP SLOT</span>
                  <span
                    className={`availability-pill ${doctor.currentlyAvailable ? "is-available" : "is-appointment"}`}
                  >
                    {doctor.currentlyAvailable ? "Available" : "By appointment"}
                  </span>
                  <div className="doctor-reveal">
                    <span className="reveal-label">Consultation schedule</span>
                    <strong>{doctor.schedule}</strong>
                    <span className="reveal-hours">
                      <Clock3 size={13} /> {doctor.hours}
                    </span>
                    <span className="reveal-note">Hover / tap to view</span>
                  </div>
                </div>
                <div className="doctor-meta">
                  <p className="doctor-specialty">{doctor.specialty}</p>
                  <h3>{doctor.name}</h3>
                  <p className="doctor-credential">{doctor.credential}</p>
                  <p className="doctor-detail">{doctor.detail}</p>
                  <div className="doctor-schedule">
                    <span>
                      <CalendarDays size={14} /> {doctor.schedule}
                    </span>
                    <span>
                      <Clock3 size={14} /> {doctor.hours}
                    </span>
                    <span
                      className={
                        doctor.emergency
                          ? "emergency-available"
                          : "routine-only"
                      }
                    >
                      {doctor.emergency
                        ? "Emergency support available"
                        : doctor.currentlyAvailable
                          ? "Routine consultations"
                          : "By appointment"}
                    </span>
                  </div>
                  <button
                    className="doctor-link"
                    onClick={() => setSelectedDoctor(doctor.name)}
                  >
                    View profile <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="privacy-note">
            <ShieldCheck size={17} /> Doctor portraits are intentionally left
            blank for privacy. Add approved profile images later in each
            portrait slot.
          </p>
        </section>

        <section className="hours-section" id="hours">
          <div className="hours-copy reveal">
            <p className="eyebrow">Plan your visit</p>
            <h2>
              Good to know
              <br />
              <em>before you arrive.</em>
            </h2>
            <p>
              Our front desk will guide you to the right doctor. Please call
              ahead for the latest availability, especially for specialist
              consultations.
            </p>
          </div>
          <div className="hours-panel reveal">
            <div className="hours-panel-head">
              <span>Chamber hours</span>
              <span>Open weekly</span>
            </div>
            <div className="hours-row">
              <b>Monday — Saturday</b>
              <span>9:00 AM — 8:00 PM</span>
            </div>
            <div className="hours-row">
              <b>Sunday</b>
              <span>Emergency calls only</span>
            </div>
            <div className="emergency-box">
              <div className="emergency-icon">
                <Phone size={17} />
              </div>
              <div>
                <strong>For urgent medical help</strong>
                <p>
                  Call <a href="tel:+919831886757">98318 86757</a> immediately.
                  For life-threatening emergencies, contact your local emergency
                  service first.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="location-section" id="location">
          <div className="location-copy reveal">
            <p className="eyebrow">Find the chamber</p>
            <h2>
              Close to home,
              <br />
              <em>easy to reach.</em>
            </h2>
            <div className="location-address">
              <MapPin size={18} />
              <address>
                56/A Thakur Das Babu Lane,
                <br />
                Opposite Bandhab Sangha Club Ground,
                <br />
                Serampore 712201
              </address>
            </div>
            <a
              className="button button--outline"
              href="https://maps.google.com/?q=56%2FA%20Thakur%20Das%20Babu%20Lane%2C%20Serampore%20712201"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="map-frame reveal">
            <div
              className="map-widget"
              aria-label="Interactive chamber locator map"
            >
              <div className="map-toolbar">
                <span>
                  <MapPin size={14} /> SERAMPORE / 712201
                </span>
                <div>
                  <button
                    aria-label="Zoom out"
                    onClick={() => setMapZoom(Math.max(0.85, mapZoom - 0.1))}
                  >
                    −
                  </button>
                  <button
                    aria-label="Zoom in"
                    onClick={() => setMapZoom(Math.min(1.35, mapZoom + 0.1))}
                  >
                    +
                  </button>
                </div>
              </div>
              <div
                className="map-canvas"
                style={{ transform: `scale(${mapZoom})` }}
              >
                <svg
                  viewBox="0 0 700 390"
                  role="img"
                  aria-label="Stylized map showing Relife Health Care"
                >
                  <path
                    className="map-river"
                    d="M-30 85 C160 35 220 190 365 130 S575 50 740 105 L740 0 L-30 0Z"
                  />
                  <path
                    className="map-road map-road--wide"
                    d="M-30 314 C150 275 218 316 358 256 S532 172 738 224"
                  />
                  <path
                    className="map-road"
                    d="M64 -20 C99 80 99 185 175 411"
                  />
                  <path
                    className="map-road"
                    d="M222 -20 C196 79 282 166 299 410"
                  />
                  <path
                    className="map-road"
                    d="M474 -20 C453 93 559 178 623 420"
                  />
                  <path
                    className="map-road"
                    d="M-30 168 C152 192 198 102 345 185 S570 288 740 263"
                  />
                  <path
                    className="map-minor"
                    d="M-20 242 L720 340 M30 40 L650 390 M420 -15 L120 410"
                  />
                  <text x="46" y="105" className="map-label">
                    THAKUR DAS BABU LANE
                  </text>
                  <text x="480" y="286" className="map-label">
                    SERAMPORE
                  </text>
                  <g className="map-pin">
                    <circle cx="352" cy="198" r="22" />
                    <path d="M352 232 C335 212 328 205 328 193 A24 24 0 1 1 376 193 C376 205 369 212 352 232Z" />
                    <circle cx="352" cy="193" r="7" />
                  </g>
                </svg>
              </div>
              <div className="map-card">
                <span className="map-card-mark">
                  <HeartPulse size={15} />
                </span>
                <span>
                  <strong>Relife Health Care</strong>
                  <small>56/A Thakur Das Babu Lane</small>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="visit-section" id="visit">
          <div className="visit-background">
            <img
              src="/manus-storage/relife-appointment-texture_e327888e.png"
              alt=""
            />
            <div className="visit-overlay" />
          </div>
          <div className="visit-content reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-line" /> Start with a conversation
            </p>
            <h2>
              When you’re ready,
              <br />
              <em>we’re here.</em>
            </h2>
            <p>
              Call the chamber and our team will help you choose the right
              doctor and next step.
            </p>
            <div className="visit-actions">
              <a className="button button--copper" href="tel:+919831886757">
                <Phone size={17} /> Call 98318 86757
              </a>
              <a
                className="button button--ghost"
                href="https://wa.me/919831886757"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp the chamber <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="visit-contact reveal">
            <p className="eyebrow eyebrow--light">Find us here</p>
            <address>
              <MapPin size={18} />
              56/A Thakur Das Babu Lane,
              <br />
              Opposite Bandhab Sangha Club Ground,
              <br />
              Serampore 712201
            </address>
            <a
              href="https://maps.google.com/?q=56%2FA%20Thakur%20Das%20Babu%20Lane%2C%20Serampore%20712201"
              target="_blank"
              rel="noreferrer"
              className="text-link text-link--light"
            >
              Open in Maps <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Logo compact />
        <div className="footer-copy">
          <p>Your health, our promise.</p>
          <small>© 2026 Relife Health Care · Health & wellness support</small>
        </div>
        <div className="footer-links">
          <a href="tel:+919831886757">98318 86757</a>
          <a href="tel:+919831959447">98319 59447</a>
        </div>
      </footer>
      <div className={`quick-actions ${quickOpen ? "is-open" : ""}`}>
        <div className="quick-action-links">
          <a href="tel:+919831886757">
            <Phone size={16} />
            <span>
              <b>Emergency line</b>
              <small>98318 86757</small>
            </span>
          </a>
          <a href="tel:+919831959447">
            <Phone size={16} />
            <span>
              <b>Second line</b>
              <small>98319 59447</small>
            </span>
          </a>
          <button onClick={() => scrollTo("visit")}>
            <CalendarDays size={16} />
            <span>
              <b>Book a visit</b>
              <small>Choose a doctor</small>
            </span>
          </button>
        </div>
        <button
          className="floating-call"
          aria-label="Open quick actions"
          aria-expanded={quickOpen}
          onClick={() => setQuickOpen(!quickOpen)}
        >
          {quickOpen ? <X size={18} /> : <Phone size={18} />}
        </button>
      </div>
      {selectedDoctor && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-title"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedDoctor(null)}
              aria-label="Close profile"
            >
              <X size={18} />
            </button>
            <div className="modal-avatar">
              {doctors.find(doctor => doctor.name === selectedDoctor)?.initials}
            </div>
            <p className="eyebrow">Profile window</p>
            <h2 id="profile-title">{selectedDoctor}</h2>
            <p>
              This profile is ready for approved credentials, areas of focus,
              consultation hours, and a privacy-approved portrait.
            </p>
            <button
              className="button button--copper"
              onClick={() => {
                setSelectedDoctor(null);
                scrollTo("visit");
              }}
            >
              Ask about an appointment <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
