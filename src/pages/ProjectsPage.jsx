import { useEffect, useRef, useState } from 'react';
import {
  FaRulerCombined, FaCheckCircle, FaWrench,
  FaTh, FaIndustry, FaBuilding, FaWarehouse, FaCogs,
  FaMapMarkerAlt, FaShoppingBag, FaClipboardCheck, FaDraftingCompass,
  FaTruck, FaTools, FaSearch, FaHandshake
} from 'react-icons/fa';
import HeroBanner from '../components/HeroBanner';
import SectionTitle from '../components/SectionTitle';
import heroImg from '../assets/images/hero_background_1780933985255.png';
import { profileProjects } from '../profileProjects';
import './ProjectsPage.css';

const categories = [
  { id: 'all', label: 'All Projects', icon: <FaTh /> },
  { id: 'industrial', label: 'Industrial Roofing', icon: <FaIndustry /> },
  { id: 'peb', label: 'PEB Buildings', icon: <FaBuilding /> },
  { id: 'warehouse', label: 'Warehouse', icon: <FaWarehouse /> },
  { id: 'sports', label: 'Sports & Recreation', icon: <FaShoppingBag /> },
  { id: 'steel', label: 'Steel Fabrication', icon: <FaCogs /> },
];

const methodology = [
  { icon: FaClipboardCheck, title: 'Consultation', description: 'Confirm client requirements, assess the site, and review feasibility.' },
  { icon: FaDraftingCompass, title: 'Design & Engineering', description: 'Develop the structural design, 3D model, and material specifications.' },
  { icon: FaCogs, title: 'Fabrication', description: 'Fabricate steel components and check quality at each stage.' },
  { icon: FaTruck, title: 'Logistics & Delivery', description: 'Plan safe transport and coordinate delivery to site.' },
  { icon: FaTools, title: 'Installation', description: 'Erect and install the structure in line with site safety plans.' },
  { icon: FaSearch, title: 'Testing & Quality Check', description: 'Check dimensions, inspect welds and materials, and verify compliance.' },
  { icon: FaHandshake, title: 'Commissioning & Handover', description: 'Complete the final inspection, documentation, and project handover.' },
];

const stageDuration = 1350;
const connectorDuration = 650;
const completedDuration = 1800;

function ProjectMethodology() {
  const flowRef = useRef(null);
  const [playingStage, setPlayingStage] = useState(-1);
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    const region = flowRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let visible = false;

    function playStage(index) {
      setPlayingStage(index);
      setConnecting(false);
      timer = window.setTimeout(() => {
        setConnecting(true);
        const lastStage = index === methodology.length - 1;
        timer = window.setTimeout(
          () => playStage(lastStage ? 0 : index + 1),
          lastStage ? completedDuration : connectorDuration,
        );
      }, stageDuration);
    }

    function synchronizePlayback() {
      window.clearTimeout(timer);
      if (visible && !motion.matches) {
        playStage(0);
      } else {
        setPlayingStage(-1);
        setConnecting(false);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      synchronizePlayback();
    }, { rootMargin: '0px 0px -15% 0px' });

    observer.observe(region);
    motion.addEventListener('change', synchronizePlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', synchronizePlayback);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section className="execution-section">
      <div className="container">
        <SectionTitle
          subtitle="From Concept to Completion"
          title="Project Execution Methodology"
        />
        <div
          ref={flowRef}
          className="execution-flow"
          role="region"
          aria-label="Project execution stages"
          style={{ '--stage-time': `${stageDuration}ms`, '--connector-time': `${connectorDuration}ms` }}
        >
          <ol className="execution-steps">
            {methodology.map(({ icon: Icon, title, description }, index) => {
              const current = index === playingStage;
              const completed = index < playingStage;
              const status = current ? (connecting ? ' is-connecting' : ' is-working') : (completed ? ' is-complete' : '');
              return (
                <li className={`execution-step${status}`} key={title}>
                  <div className="execution-stage" aria-hidden="true">
                    <span className="execution-marker"><Icon /></span>
                    <FaCheckCircle className="execution-complete" />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? profileProjects
    : profileProjects.filter((p) => p.categories.includes(activeFilter));

  return (
    <>
      <HeroBanner
        title="Our Projects"
        subtitle="Every project reflects our commitment to quality and engineering excellence."
        backgroundImage={heroImg}
        breadcrumbs={[{ label: 'Projects' }]}
      />

      {/* ===== OUR WORK SECTION ===== */}
      <section className="projects-section">
        <div className="container">
          <SectionTitle
            subtitle="Our Work"
            title="Completed Projects"
            description="Explore our roofing and steel construction projects."
          />

          {/* Filter Tabs */}
          <div className="project-filter-bar" data-aos="fade-up">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-tab ${activeFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                <span className="filter-tab-icon">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="projects-grid">
            {filtered.map((project, index) => (
              <div
                className="project-card"
                key={project.id}
                data-aos="fade-up"
                data-aos-delay={index * 60}
              >
                {/* Image */}
                <div className="project-card-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-category-badge">{project.categoryLabel}</div>
                </div>

                {/* Info */}
                <div className="project-card-body">
                  <div className="project-card-top">
                    <h3 className="project-card-title">{project.title}</h3>
                  </div>
                  <div className="project-card-location">
                    <FaMapMarkerAlt className="location-icon" />
                    {project.location}
                  </div>
                  <div className="project-card-meta">
                    <div className="meta-chip">
                      <FaRulerCombined className="meta-icon" />
                      <div>
                        <span className="meta-label">Area</span>
                        <span className="meta-value">{project.area}</span>
                      </div>
                    </div>
                    <div className="meta-chip">
                      <FaCheckCircle className="meta-icon" />
                      <div>
                        <span className="meta-label">Highlight</span>
                        <span className="meta-value">{project.highlight}</span>
                      </div>
                    </div>
                    <div className="meta-chip">
                      <FaWrench className="meta-icon" />
                      <div>
                        <span className="meta-label">Scope</span>
                        <span className="meta-value">{project.scope}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProjectMethodology />
    </>
  );
};

export default ProjectsPage;
