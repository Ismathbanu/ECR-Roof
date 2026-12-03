import { useEffect, useRef } from 'react';
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaUser,
  FaPaperPlane
} from 'react-icons/fa';
import HeroBanner from '../components/HeroBanner';
import heroImg from '../assets/images/hero_background_1780933985255.png';
import './ContactPage.css';

const ContactPage = () => {
  const formContainer = useRef(null);

  useEffect(() => {
    const script = document.getElementById('simply-form-script');
    const container = formContainer.current;
    const initialize = () => window.SimplyForm?.init(container);

    script?.addEventListener('load', initialize);
    initialize();
    return () => script?.removeEventListener('load', initialize);
  }, []);

  return (
    <>
      <HeroBanner
        title="Contact Us"
        subtitle="Ready to discuss your project? Get in touch with our team."
        backgroundImage={heroImg}
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* ===== CONTACT SECTION ===== */}
      <section className="contact-section">
        <div className="container">
          <div className="row g-4">
            {/* Contact Info */}
            <div className="col-lg-5" data-aos="fade-right">
              <div className="contact-info-wrapper">
                <div className="contact-info-card">
                  <h3>Get In Touch</h3>
                  <p className="contact-info-subtitle">
                    Whether you're planning a new project or upgrading an existing facility,
                    we're ready to assist you.
                  </p>

                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <FaMapMarkerAlt />
                    </div>
                    <div>
                      <div className="contact-detail-label">Our Location</div>
                      <div className="contact-detail-value">
                        No.T-1, SIDCO Industrial Estate,<br />
                        Semmandalam, Cuddalore - 607001
                      </div>
                    </div>
                  </div>

                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <FaPhoneAlt />
                    </div>
                    <div>
                      <div className="contact-detail-label">Phone Numbers</div>
                      <div className="contact-detail-value">
                        <a href="tel:+918680802244">+91 86808 02244</a><br />
                        <a href="tel:+919489228521">+91 94892 28521</a>
                      </div>
                    </div>
                  </div>

                  <div className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <FaEnvelope />
                    </div>
                    <div>
                      <div className="contact-detail-label">Email Address</div>
                      <div className="contact-detail-value">
                        <a href="mailto:info@evercoolroofing.com">info@evercoolroofing.com</a>
                      </div>
                    </div>
                  </div>

                  <div className="contact-person">
                    <div className="contact-person-name">
                      <FaUser style={{ marginRight: '8px', fontSize: '0.9rem' }} />
                      A.K. Sumthaz
                    </div>
                    <div className="contact-person-title">Managing Director</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7" data-aos="fade-left">
              <div className="contact-form-wrapper" ref={formContainer}>
                <h3>Send Us an Enquiry</h3>
                <p className="contact-form-subtitle">
                  Tell us about your project and our team will be in touch.
                </p>
                <form
                  data-simply-form="sf_ab5styp5xwmc559g"
                  data-success="Thanks! We'll be in touch soon."
                  action="https://simply-email.majesticuser.workers.dev/f/sf_ab5styp5xwmc559g"
                  method="post"
                >
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-floating-custom">
                        <label htmlFor="name">Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          name="name"
                          required


                          placeholder="Your Full Name"
                        />

                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating-custom">
                        <label htmlFor="company">Company Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          id="company"
                          name="company"
                          autoComplete="organization"
                          pattern={String.raw`.*\S.*`}
                          required


                          placeholder="Your Company"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating-custom">
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                          type="tel"
                          className="form-control"
                          id="phone"
                          name="phone"
                          autoComplete="tel"
                          pattern={String.raw`\+?\s*(?:\d\s*){10,15}`}
                          title="Enter 10 to 15 digits, with an optional leading +."
                          required


                          placeholder="+91 XXXXX XXXXX"
                        />

                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating-custom">
                        <label htmlFor="email">Email Address</label>
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          name="email"


                          placeholder="your@email.com"
                        />

                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating-custom">
                        <label htmlFor="requirement">Project Requirement</label>
                        <select
                          className="form-select"
                          id="requirement"
                          name="project_requirement"


                        >
                          <option value="">Select a service</option>
                          <option value="Industrial Roofing">Industrial Roofing</option>
                          <option value="Pre-Engineered Buildings(PEB)">Pre-Engineered Buildings (PEB)</option>
                          <option value="Steel Fabrication">Steel Fabrication</option>
                          <option value="Roofing Sheet Installation">Roofing Sheet Installation</option>
                          <option value="Maintenance & Renovation">Maintenance & Renovation</option>
                          <option value="Turnkey Project Execution">Turnkey Project Execution</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating-custom">
                        <label htmlFor="message">Message *</label>
                        <textarea
                          className="form-control"
                          id="message"
                          name="message"
                          required


                          placeholder="Include the project location, approximate area and scope."
                          rows="4"
                        ></textarea>

                      </div>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-submit">
                        <FaPaperPlane /> Send Enquiry
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section className="map-section" data-aos="fade-up">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.3!2d79.7!3d11.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDQ1JzAwLjAiTiA3OcKwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ever Cool Roofing Location"
        ></iframe>
      </section>
    </>
  );
};

export default ContactPage;
