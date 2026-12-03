import { Link } from 'react-router-dom';
import {
  FaAward, FaEye, FaBullseye, FaCheck, FaUsers,
  FaRulerCombined, FaArrowRight,
  FaUserShield, FaGem,
  FaLightbulb, FaShieldAlt, FaFileContract
} from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import LogoCarousel from '../components/LogoCarousel';
import StatCounter from '../components/StatCounter';
import heroImg from '../assets/images/hero_background_1780933985255.png';
import aboutHeroImg from '../assets/images/about_hero_steel_structure_1780940334952.png';
import aboutImg from '../assets/images/about_section_1780933997678.png';
import './AboutPage.css';

const partnersList = [
  { name: 'Tata Agrico', image: 'tata-agrico' },
  { name: 'Tata Structura', image: 'tata-structura' },
  { name: 'Tata BlueScope Steel', image: 'tata-bluescope' },
  { name: 'Asian Paints', image: 'asian-paints' },
  { name: 'SAIL', image: 'sail' },
  { name: 'Berger', image: 'berger' },
  { name: 'JSW', image: 'jsw' },
  { name: 'Corroshield Fasteners', image: 'corroshield' },
  { name: 'Nippon Paint', image: 'nippon-paint' },
];

const certificationsList = [
  {
    icon: <FaFileContract />,
    title: 'GST Registered',
    description: 'Fully compliant with state and national tax frameworks, providing official GST-ready invoicing.'
  },
  {
    icon: <FaAward />,
    title: 'MSME Sustainable (ZED) Bronze',
    description: 'Bronze certification under the MSME Sustainable Zero Defect Zero Effect scheme.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Safety Compliance',
    description: 'Zero-accident site guidelines, safety harnesses, mandatory PPE, and continuous safety audits.'
  },
  {
    icon: <FaCheck />,
    title: 'Quality Assurance Process',
    description: 'Rigorous quality check gates at steel sourcing, shop welding, and final site erection phases.'
  },
  {
    icon: <FaRulerCombined />,
    title: 'Industry Standards Followed',
    description: 'Structures strictly conform to IS (Indian Standard) design codes and structural loading specifications.'
  }
];

const AboutPage = () => {
  const missionPoints = [
    'Deliver innovative and durable roofing solutions.',
    'Maintain the highest standards of quality and safety.',
    'Foster long-term relationships with clients.',
    'Continuously improve through technology and innovation.',
    'Create sustainable structures that stand the test of time.',
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="about-hero" style={{ backgroundImage: `url(${aboutHeroImg})` }}>
        <div className="about-hero-content">
          <div className="container">
            <h1 data-aos="fade-up">About Us</h1>
            <div className="about-hero-divider" data-aos="fade-up" data-aos-delay="100"></div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT CONTENT ===== */}
      <section className="about-content-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="about-image-wrapper">
                <img src={aboutImg} alt="About Ever Cool Roofing" />
                <div className="about-image-accent"></div>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="about-text">
                <h2>About Ever Cool Roofing</h2>
                <p><strong>Established January 2010</strong></p>
                <div className="accent-line"></div>
                <p>
                  Ever Cool Roofing is a leading structural roofing and steel construction
                  company dedicated to providing innovative and durable roofing systems for
                  industrial, commercial, and infrastructure projects.
                </p>
                <p>
                  Established with a vision to deliver quality roofing solutions, we have
                  built a reputation based on trust, reliability, and engineering excellence.
                  Our expertise spans across industrial roofing, warehouse construction,
                  steel fabrication, PEB structures, and turnkey project execution.
                </p>
                <p>
                  We work closely with our clients to understand their requirements and
                  develop practical solutions that maximize value and performance.
                </p>
                <Link to="/services" className="btn-accent" style={{ marginTop: '12px' }}>
                  Explore Our Services <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VISION & MISSION ===== */}
      <section className="vision-mission-section">
        <div className="container">
          <div className="row g-4">
            {/* Vision Card */}
            <div className="col-md-6" data-aos="fade-right">
              <div className="vm-card-premium">
                <div className="vm-header">
                  <div className="vm-icon-circle">
                    <FaEye />
                  </div>
                  <div className="vm-title-area">
                    <span className="vm-subtitle">OUR FOUNDATION</span>
                    <h3>OUR VISION</h3>
                  </div>
                </div>
                <p className="vm-text">
                  To become one of the most trusted structural roofing and steel construction
                  companies by consistently delivering excellence in quality, safety, and
                  customer satisfaction.
                </p>
                <div className="vm-bottom-line"></div>
              </div>
            </div>

            {/* Mission Card */}
            <div className="col-md-6" data-aos="fade-up">
              <div className="vm-card-premium">
                <div className="vm-header">
                  <div className="vm-icon-circle">
                    <FaBullseye />
                  </div>
                  <div className="vm-title-area">
                    <span className="vm-subtitle">OUR ROADMAP</span>
                    <h3>OUR MISSION</h3>
                  </div>
                </div>
                <ul className="vm-list">
                  {missionPoints.map((point, i) => (
                    <li key={i}>
                      <span className="vm-check-icon"><FaCheck /></span>
                      <span className="vm-point-text">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MD MESSAGE ===== */}
      <section className="md-section-premium">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5 col-md-6" data-aos="fade-right">
              <div className="md-photo-wrapper">
                <img src="/profile/sumthaz-portrait.jpg" alt="A.K. Sumthaz - Managing Director" />
                <div className="md-dots-accent"></div>
              </div>
            </div>
            <div className="col-lg-7 col-md-6" data-aos="fade-left">
              <div className="md-message-content">
                <span className="md-section-subtitle">MANAGING DIRECTOR'S MESSAGE</span>
                <div className="md-quote-symbol">"</div>
                <div className="md-paragraphs">
                  <p>
                    At Ever Cool Roofing, we believe that quality construction begins with strong foundations and dependable roofing systems. Our commitment is to provide every client with solutions that are engineered for durability, safety, and long-term performance.
                  </p>
                  <p>
                    We take pride in delivering projects that not only meet expectations but exceed them through professional service, technical expertise, and unwavering dedication to quality.
                  </p>
                </div>
                
                <div className="md-signature-block">
                  <div className="md-signature-handwritten">A.K. Sumthaz</div>
                  <div className="md-signature-name">A.K. Sumthaz</div>
                  <div className="md-signature-title">Managing Director</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR CORE VALUES ===== */}
      <section className="core-values-section">
        <div className="container">
          <SectionTitle
            subtitle="Core Values"
            title="OUR CORE VALUES"
          />
          <div className="values-row-wrapper">
            <div className="value-box-item" data-aos="fade-up" data-aos-delay="0">
              <div className="value-icon-circle">
                <FaUserShield />
              </div>
              <h4>Integrity</h4>
              <p>We conduct our business with honesty and transparency.</p>
            </div>
            
            <div className="value-box-item" data-aos="fade-up" data-aos-delay="100">
              <div className="value-icon-circle">
                <FaUsers />
              </div>
              <h4>Quality</h4>
              <p>We apply quality checks from material sourcing through installation.</p>
            </div>
            
            <div className="value-box-item" data-aos="fade-up" data-aos-delay="200">
              <div className="value-icon-circle">
                <FaGem />
              </div>
              <h4>Customer Focus</h4>
              <p>We work closely with clients to understand their requirements.</p>
            </div>
            
            <div className="value-box-item" data-aos="fade-up" data-aos-delay="300">
              <div className="value-icon-circle">
                <FaLightbulb />
              </div>
              <h4>Innovation</h4>
              <p>We embrace new technologies and better ways of working.</p>
            </div>
            
            <div className="value-box-item" data-aos="fade-up" data-aos-delay="400">
              <div className="value-icon-circle">
                <FaShieldAlt />
              </div>
              <h4>Safety</h4>
              <p>We prioritize site safety for our teams, partners and clients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CERTIFICATIONS & COMPLIANCE ===== */}
      <section className="compliance-section-premium bg-off-white">
        <div className="container">
          <SectionTitle
            subtitle="Verified Standards"
            title="CERTIFICATIONS & COMPLIANCE"
          />
          <div className="compliance-grid">
            {certificationsList.map((cert, idx) => (
              <div 
                key={idx} 
                className="compliance-card-premium"
                data-aos="zoom-in"
                data-aos-delay={idx * 100}
              >
                <div className="compliance-icon-box">
                  {cert.icon}
                </div>
                <h4>{cert.title}</h4>
                <div className="compliance-divider"></div>
                <p>{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CLIENTS & PARTNERS — Infinite Carousel ===== */}
      <section className="partners-section-premium">
        <div className="container">
          <SectionTitle
            subtitle="Our Network"
            title="FEATURED BRANDS"
          />
        </div>
        <LogoCarousel logos={partnersList} label="Featured brands" />
      </section>
    </>
  );
};

export default AboutPage;
