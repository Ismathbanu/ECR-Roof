import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheck, FaArrowRight, FaIndustry, FaBuilding, FaCogs,
  FaTools, FaProjectDiagram, FaUsers, FaCalendarCheck, FaRulerCombined,
  FaClock, FaMapMarkerAlt,
  FaHardHat, FaDraftingCompass, FaWarehouse, FaTractor, FaRoad,
  FaGraduationCap, FaClipboardCheck, FaTruck, FaCheckCircle, FaPhoneAlt,
  FaCertificate, FaBoxes, FaChevronLeft, FaChevronRight
} from 'react-icons/fa';
import { MdEngineering } from 'react-icons/md';
import SectionTitle from '../components/SectionTitle';
import LogoCarousel from '../components/LogoCarousel';
import StatCounter from '../components/StatCounter';
import heroIndustrialImg from '../assets/images/hero_industrial_building_1780936715270.png';
import heroImg from '../assets/images/hero_background_1780933985255.png';
import aboutImg from '../assets/images/about_section_1780933997678.png';
import industrialImg from '../assets/images/service_industrial_roofing_1780934030238.png';
import pebImg from '../assets/images/service_peb_1780934045407.png';
import fabricationImg from '../assets/images/service_fabrication_1780934057825.png';
import sheetsImg from '../assets/images/service_roofing_sheets_1780934076469.png';
import maintenanceImg from '../assets/images/service_maintenance_1780934089962.png';
import { profileProjects } from '../profileProjects';
import './HomePage.css';

const featuredProjects = [...profileProjects, ...profileProjects];

const clients = [
  { name: 'Renault Car Service', image: 'renault' },
  { name: 'TVS Showrooms', image: 'tvs' },
  { name: 'Honda Showroom', image: 'honda' },
  { name: 'Annamalai Educational Trust', image: 'annamalai' },
  { name: 'M/s Saradharam Builders', image: 'saradharam' },
  { name: 'AVT Leathers', image: 'avt' },
  { name: 'TNWC Warehouse', image: 'tnwc' },
  { name: 'NRN Promoters & Hotels', image: 'nrn' },
  { name: 'Sacred Heart Convent School', image: 'sacred-heart' },
];

const HomePage = () => {



  const servicesList = [
    {
      num: '01',
      title: 'Industrial Roofing',
      desc: 'High-durability roofing systems engineered for factories, warehouses, and processing units across Tamil Nadu.',
      image: industrialImg,
    },
    {
      num: '02',
      title: 'Pre-Engineered Buildings (PEB)',
      desc: 'Complete Pre-Engineered Building solutions offering rapid construction, durability, and layout flexibility.',
      image: pebImg,
    },
    {
      num: '03',
      title: 'Structural Steel Fabrication',
      desc: 'In-house precision engineering and fabrication of custom roof trusses, platforms, and heavy frameworks.',
      image: fabricationImg,
    },
    {
      num: '04',
      title: 'Roofing Sheet Installation',
      desc: 'Professional installation of roofing sheets with a focus on alignment, weather protection and site safety.',
      image: sheetsImg,
    },
    {
      num: '05',
      title: 'Roof Maintenance & Renovation',
      desc: 'Preventive inspection, leak detection, and structural maintenance to extend the lifespan of your roof.',
      image: maintenanceImg,
    },
    {
      num: '06',
      title: 'Turnkey Project Execution',
      desc: 'From site assessment and engineering through fabrication, delivery, installation and handover.',
      image: heroIndustrialImg,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(profileProjects.length);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 576) {
        setVisibleCards(1);
      } else if (window.innerWidth < 992) {
        setVisibleCards(2);
      } else if (window.innerWidth < 1200) {
        setVisibleCards(3);
      } else {
        setVisibleCards(profileProjects.length);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, featuredProjects.length - visibleCards));
  }, [visibleCards]);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = featuredProjects.length - visibleCards;
        if (prev >= maxIndex) {
          return 0;
        }
        return prev + 1;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [visibleCards, autoplay]);

  const handlePrev = () => {
    setCurrentIndex((prev) => {
      const maxIndex = featuredProjects.length - visibleCards;
      if (prev === 0) {
        return maxIndex;
      }
      return prev - 1;
    });
  };

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const maxIndex = featuredProjects.length - visibleCards;
      if (prev >= maxIndex) {
        return 0;
      }
      return prev + 1;
    });
  };

  const industries = [
    { icon: <FaIndustry />, title: 'Manufacturing', desc: 'Factories, assembly plants & production floors' },
    { icon: <FaWarehouse />, title: 'Warehousing', desc: 'Logistics hubs, cold storage & distribution centres' },
    { icon: <FaBuilding />, title: 'Commercial', desc: 'Office complexes, retail parks & showrooms' },
    { icon: <FaTractor />, title: 'Agriculture', desc: 'Crop storage, agri-processing & farm sheds' },
    { icon: <FaRoad />, title: 'Logistics & Transport', desc: 'Transport terminals, cargo handling & fleet facilities' },
    { icon: <FaGraduationCap />, title: 'Education', desc: 'Schools, colleges & institutional campuses' },
  ];

  const whyChoose = [
    {
      icon: <MdEngineering />,
      title: 'Engineering Expertise',
      proof: '10+ years structural engineering team',
    },
    {
      icon: <FaHardHat />,
      title: 'Dedicated Installation Team',
      proof: '80+ trained on-site professionals',
    },
    {
      icon: <FaCogs />,
      title: 'In-House Fabrication',
      proof: 'Own fabrication unit — faster lead times',
    },
    {
      icon: <FaBoxes />,
      title: 'Quality Materials',
      proof: 'JSW, TATA BlueScope & Tata Steel sourced',
    },
    {
      icon: <FaClock />,
      title: 'Timely Delivery',
      proof: '98% on-time completion rate',
    },
    {
      icon: <FaCertificate />,
      title: 'Safety Compliance',
      proof: 'OSHA-aligned protocols on every site',
    },
  ];

  const processSteps = [
    { step: '01', icon: <FaClipboardCheck />, title: 'Consultation & Site Assessment', desc: 'Review requirements and assess site feasibility.' },
    { step: '02', icon: <FaDraftingCompass />, title: 'Design & Planning', desc: 'Structural drawings, load calculations & project timeline.' },
    { step: '03', icon: <FaCogs />, title: 'Fabrication', desc: 'In-house CNC cutting, quality testing & material prep.' },
    { step: '04', icon: <FaTools />, title: 'Delivery & Installation', desc: 'Coordinate safe transport and on-site installation.' },
    { step: '05', icon: <FaCheckCircle />, title: 'Quality Check', desc: 'Multi-point inspection — waterproofing, alignment & integrity.' },
    { step: '06', icon: <FaTruck />, title: 'Commissioning & Handover', desc: 'Complete final inspection, documentation and project handover.' },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="home-hero" style={{ backgroundImage: `url(${heroIndustrialImg})` }}>
        <div className="home-hero-content">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-md-10">
                <div className="hero-subtitle-label">
                  <div className="hero-subtitle-line"></div>
                  <div className="hero-subtitle-text">Engineered for Excellence</div>
                </div>
                <h1>
                  Complete Structural <span className="hero-h1-accent">Roofing Solutions</span>
                  <span className="hero-heading-audience">for Industrial &amp; Commercial Projects</span>
                </h1>
                <p className="hero-tagline">
                  Engineered for Strength. Built for Durability.
                </p>
                <p className="hero-desc">
                  End-to-end roofing, PEB buildings &amp; steel fabrication for
                  industrial and commercial projects across Tamil Nadu.
                </p>
                <div className="hero-chips">
                  <span className="hero-chip"><FaCheck /> Quality Assured</span>
                  <span className="hero-chip"><FaCheck /> On-Time Delivery</span>
                  <span className="hero-chip"><FaCheck /> Established January 2010</span>
                </div>
                <div className="hero-buttons">
                  <Link to="/contact" className="btn-accent">
                    Request a Quote <FaArrowRight />
                  </Link>
                  <Link to="/projects" className="btn-outline-light-custom">
                    View Projects <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-ticker">
          <div className="ticker-track">
            {[1, 2, 3, 4].map((i) => (
              <div className="ticker-group" key={i} style={{ display: 'flex', alignItems: 'center' }}>
                <span className="ticker-item">Industrial Roofing <span className="ticker-dot"></span></span>
                <span className="ticker-item">PEB Buildings <span className="ticker-dot"></span></span>
                <span className="ticker-item">Steel Fabrication <span className="ticker-dot"></span></span>
                <span className="ticker-item">Turnkey Execution <span className="ticker-dot"></span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST IMPACT BAR ===== */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-bar-inner">
            <div className="trust-item" data-aos="zoom-in" data-aos-delay="0">
              <span className="trust-num">100<span className="trust-plus">+</span></span>
              <span className="trust-label">Projects Completed</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item" data-aos="zoom-in" data-aos-delay="80">
              <span className="trust-num">10<span className="trust-plus">+</span></span>
              <span className="trust-label">Years Experience</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item" data-aos="zoom-in" data-aos-delay="160">
              <span className="trust-num">2M<span className="trust-plus">+</span></span>
              <span className="trust-label">Sq. Ft. Built</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item" data-aos="zoom-in" data-aos-delay="240">
              <span className="trust-num">50<span className="trust-plus">+</span></span>
              <span className="trust-label">Skilled Professionals</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item" data-aos="zoom-in" data-aos-delay="320">
              <span className="trust-num"><FaMapMarkerAlt style={{ fontSize: '1.2rem' }} /></span>
              <span className="trust-label">Tamil Nadu Coverage</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WELCOME / ABOUT ===== */}
      <section className="welcome-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="welcome-image-wrapper">
                <img src={aboutImg} alt="Ever Cool Roofing" />
                <div className="welcome-experience-badge">
                  <div className="years">10+</div>
                  <div className="exp-text">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="welcome-text">
                <span className="subtitle" style={{ color: 'var(--accent)', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '3px' }}>
                  Company Overview
                </span>
                <h2>Building Stronger Structures with Engineering Excellence</h2>
                <div className="accent-line"></div>
                <p>
                  ECR Solutions provides structural roofing, pre-engineered buildings (PEB),
                  steel fabrication, and industrial roofing systems for industrial, commercial,
                  and infrastructure projects.
                </p>
                <p>
                  We manage projects from concept and structural design through fabrication,
                  installation, and completion, with a focus on safety, durability, and
                  long-term performance.
                </p>
                <p>
                  Our work spans factories, warehouses, manufacturing units, commercial
                  buildings, logistics centres, and large-scale infrastructure developments.
                </p>
                <Link to="/about" className="btn-accent" style={{ marginTop: '12px' }}>
                  Learn More About Us <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="hs-section">
        <div className="container">
          <SectionTitle
            subtitle="What We Offer"
            title="Services We Provide"
            description="Premium structural roofing and steel construction solutions customized for B2B industrial projects."
          />
          <div className="hs-grid">
            {servicesList.map((service, i) => (
              <div
                className="hs-card"
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="hs-card-image">
                  <img src={service.image} alt={service.title} />
                  <div className="hs-card-overlay"></div>
                </div>
                <div className="hs-card-number">{service.num}</div>
                <div className="hs-card-body">
                  <h4 className="hs-card-title">{service.title}</h4>
                  <p className="hs-card-desc">{service.desc}</p>
                  <Link to="/services" className="hs-card-link">
                    Read More <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS — Carousel Layout ===== */}
      <section className="fpc-section">
        <div className="container">
          <SectionTitle
            subtitle="Our Work"
            title="Featured Projects"
            description="Explore selected roofing and steel construction projects."
          />
          <div 
            className="fpc-carousel-container" 
            data-aos="fade-up"
            onMouseEnter={() => setAutoplay(false)}
            onMouseLeave={() => setAutoplay(true)}
          >
            <button
              className="fpc-nav-btn fpc-prev"
              onClick={handlePrev}
              aria-label="Previous Project"
            >
              <FaChevronLeft />
            </button>
            <button
              className="fpc-nav-btn fpc-next"
              onClick={handleNext}
              aria-label="Next Project"
            >
              <FaChevronRight />
            </button>

            <div className="fpc-carousel-track-wrapper">
              <div
                className="fpc-carousel-track"
                style={{
                  transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
                }}
              >
                {featuredProjects.map((project, i) => (
                  <div
                    className="fpc-carousel-slide"
                    key={i}
                    style={{ width: `${100 / visibleCards}%` }}
                  >
                    <div className="fpc-card">
                      <div className="fpc-card-image">
                        <img src={project.image} alt={project.title} />
                      </div>
                      <div className="fpc-card-body">
                        <h4 className="fpc-card-title">{project.title}</h4>
                        <p className="fpc-card-location">{project.location}</p>
                        
                        <div className="fpc-card-meta">
                          <div className="fpc-meta-item">
                            <span className="fpc-meta-icon"><FaRulerCombined /></span>
                            <span className="fpc-meta-text">{project.area}</span>
                          </div>
                          <div className="fpc-meta-item">
                            <span className="fpc-meta-icon"><FaCalendarCheck /></span>
                            <span className="fpc-meta-text">{project.highlight}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '48px' }} data-aos="fade-up">
            <Link to="/projects" className="btn-accent">
              View All Projects <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES WE SERVE — HEXAGONAL STYLE ===== */}
      <section className="ind-section" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="ind-overlay"></div>
        <div className="container ind-inner">
          <SectionTitle
            subtitle="Sectors We Cover"
            title="Industries We Serve"
            description="From manufacturing plants to educational campuses — if it needs a roof, we engineer it."
            light={true}
          />
          <div className="ind-grid">
            {industries.map((ind, i) => (
              <div className="ind-card" key={i} data-aos="fade-up" data-aos-delay={i * 70}>
                <div className="ind-icon">{ind.icon}</div>
                <h5 className="ind-title">{ind.title}</h5>
                <p className="ind-desc">{ind.desc}</p>
                <div className="ind-glow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CLIENTS CHOOSE ECR ===== */}
      <section className="wce-section">
        <div className="container">
          <SectionTitle
            subtitle="Why Us"
            title="Why Clients Choose ECR"
            description="Not generic promises — real proof. Every strength backed by numbers and execution."
          />
          <div className="wce-grid">
            {whyChoose.map((item, i) => (
              <div className="wce-card" key={i} data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="wce-number">{String(i + 1).padStart(2, '0')}</div>
                <div className="wce-icon-ring">
                  {item.icon}
                </div>
                <h5 className="wce-title">{item.title}</h5>
                <div className="wce-proof">
                  <FaCheckCircle className="wce-proof-check" />
                  <span>{item.proof}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECT PROCESS — ASYMMETRIC SPLIT SCREEN ===== */}
      <section className="proc-section">
        <div className="container">
          <div className="row g-5">
            {/* Left Column: Sticky Title & CTA */}
            <div className="col-lg-4" data-aos="fade-right">
              <div className="proc-sticky-sidebar">
                <span className="subtitle-label">How We Work</span>
                <h2 className="proc-sidebar-title">Our 6-Step Execution Process</h2>
                <div className="accent-line-orange"></div>
                <p className="proc-sidebar-desc">
                  From the initial site survey to the final structural inspection and handover, 
                  we follow a rigorous, safety-first workflow to ensure structural integrity, 
                  code compliance, and on-time project completion.
                </p>
                <div style={{ marginTop: '30px' }}>
                  <Link to="/contact" className="btn-accent">
                    Get Free Site Inspection <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Right Column: Cards Grid */}
            <div className="col-lg-8" data-aos="fade-left">
              <div className="proc-split-grid">
                {processSteps.map((step, i) => (
                  <div
                    className="proc-split-card"
                    key={i}
                    data-aos="fade-up"
                    data-aos-delay={i * 80}
                  >
                    <div className="proc-split-card-accent"></div>
                    <div className="proc-split-card-header">
                      <div className="proc-split-card-icon">{step.icon}</div>
                      <span className="proc-split-card-step">Step {step.step}</span>
                    </div>
                    <h5 className="proc-split-card-title">{step.title}</h5>
                    <p className="proc-split-card-desc">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS PARALLAX ===== */}
      <section className="stats-section" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="container">
          <div className="row">
            <div className="col-6 col-md-3">
              <StatCounter end={100} suffix="+" label="Projects Completed" icon={<FaProjectDiagram />} />
            </div>
            <div className="col-6 col-md-3">
              <StatCounter end={50} suffix="+" label="Skilled Professionals" icon={<FaUsers />} />
            </div>
            <div className="col-6 col-md-3">
              <StatCounter end={10} suffix="+" label="Years Experience" icon={<FaCalendarCheck />} />
            </div>
            <div className="col-6 col-md-3">
              <StatCounter end={2} suffix="M+" label="Sq. Ft. Built" icon={<FaRulerCombined />} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SELECTED CLIENTS ===== */}
      <section className="test-section">
        <div className="container">
          <SectionTitle
            subtitle="Our Clients"
            title="Selected Clients"
            description="Selected clients across industrial and commercial projects."
          />
        </div>
        <LogoCarousel logos={clients} label="Client logos" />
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section">
        <div className="container">
          <h2 data-aos="fade-up">Ready to Start Your Next Project?</h2>
          <p data-aos="fade-up" data-aos-delay="100">
            Get expert guidance and a free site inspection for your roofing and structural needs across Tamil Nadu.
          </p>
          <div className="cta-buttons" data-aos="fade-up" data-aos-delay="200">
            <Link to="/contact" className="btn-cta-white">
              Get a Free Consultation <FaArrowRight />
            </Link>
            <a href="tel:+918680802244" className="btn-cta-outline">
              <FaPhoneAlt /> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
