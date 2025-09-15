import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import OptimizedVideo from '../../components/OptimizedVideo';
import './Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState({
    experience: 0,
    patients: 0,
    satisfaction: 0,
    emergency: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          // Start counting animation only once when statistics section becomes visible
          startCounting();
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('stats');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [hasAnimated]);

  const startCounting = () => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      
      const progress = currentStep / steps;
      
      setCounts({
        experience: Math.floor(14 * progress),
        patients: Math.floor(4875 * progress),
        satisfaction: Math.floor(97 * progress),
        emergency: 24 // Keep this static as it's "24/7"
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        // Ensure final values are exact
        setCounts({
          experience: 14,
          patients: 4875,
          satisfaction: 97,
          emergency: 24
        });
      }
    }, stepDuration);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section id="home" className="hero">
        {/* Video Background */}
        <div className="hero-video-background">
          <OptimizedVideo
            src="https://res.cloudinary.com/dvybb2xnc/video/upload/v1757930654/WhatsApp_Video_2025-09-15_at_13.01.26_74a5d93b_qs7czn.mp4"
            className="hero-video"
            autoPlay={true}
            muted={true}
            loop={true}
            playsInline={true}
          />
          <div className="hero-video-overlay"></div>
        </div>
        
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to General & Family
            </h1>
            <p className="hero-description">
              Professional healthcare services for you and your family
            </p>
            <div className="hero-buttons">
              <Link to="/services" className="hero-button hero-button-primary">
                Our Services
              </Link>
              <Link to="/appointment" className="hero-button hero-button-secondary">
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Moving Text Bar */}
      <section className="moving-text-section">
        <div className="moving-text-container">
          <div className="moving-text-content">
            <span className="moving-text-item">General & Family - Your family's health is our priority.</span>
            <span className="moving-text-item">At General & Family, we care for your entire family from children to seniors.</span>
            <span className="moving-text-item">General & Family - Comprehensive healthcare for all ages.</span>
            <span className="moving-text-item">General & Family provides preventive care, treatment, and health education.</span>
            <span className="moving-text-item">General & Family - Your trusted family doctor for generations.</span>
            <span className="moving-text-item">From routine checkups to chronic disease management at General & Family.</span>
            <span className="moving-text-item">General & Family cares for your family with expertise and compassion.</span>
            <span className="moving-text-item">General & Family - Building healthy families, building healthy communities.</span>
            <span className="moving-text-item">General & Family uses modern technology for accurate diagnosis and effective treatment.</span>
            <span className="moving-text-item">General & Family - Promoting wellness and preventing illness for your family.</span>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats" className="stats-section">
        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{counts.experience}+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counts.patients}+</div>
              <div className="stat-label">Happy Patients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counts.satisfaction}%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counts.emergency}/7</div>
              <div className="stat-label">Emergency Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`about ${isVisible ? 'about-visible' : ''}`}>
        <div className="about-container">
          <div className="about-header">
            <h2 className="about-title">About Our Clinic</h2>
            <p className="about-subtitle">
              Providing exceptional cardiac care with compassion and expertise
            </p>
          </div>
          
          <div className="about-content">
            <div className="about-text">
              <div className="about-section">
                <h3 className="about-section-title">Our Mission</h3>
                <p className="about-description">
                  At General & Family, we are committed to providing comprehensive healthcare 
                  for your entire family in a comfortable and welcoming environment. Our mission is to 
                  serve as your trusted family doctor, helping patients of all ages achieve optimal health 
                  through preventive care, personalized treatment plans, and compassionate medical expertise.
                </p>
              </div>
              
              <div className="about-section">
                <h3 className="about-section-title">Why Choose Us</h3>
                <div className="about-features">
                  <div className="about-feature">
                    <div className="about-feature-icon">
                      <img 
                        src="https://res.cloudinary.com/dvybb2xnc/image/upload/v1756195644/Screenshot_2025-08-26_110705_ap8z4i.png" 
                        alt="Experienced Team" 
                        className="about-feature-image"
                      />
                    </div>
                    <div className="about-feature-content">
                      <h4 className="about-feature-title">Experienced Family Doctors</h4>
                      <p className="about-feature-text">
                        Our team of family physicians has years of experience caring for patients 
                        of all ages and continues to stay updated with the latest medical practices.
                      </p>
                    </div>
                  </div>
                  
                  <div className="about-feature">
                    <div className="about-feature-icon">
                      <img 
                        src="https://res.cloudinary.com/dvybb2xnc/image/upload/v1757931548/Comprehensive-Care-Standard-icon_iku6mm.png" 
                        alt="Comprehensive Care" 
                        className="about-feature-image"
                      />
                    </div>
                    <div className="about-feature-content">
                      <h4 className="about-feature-title">Comprehensive Care</h4>
                      <p className="about-feature-text">
                        We provide complete healthcare services including preventive care, 
                        chronic disease management, and acute illness treatment for the whole family.
                      </p>
                    </div>
                  </div>
                  
                  <div className="about-feature">
                    <div className="about-feature-icon">
                      <img 
                        src="https://res.cloudinary.com/dvybb2xnc/image/upload/v1756116279/family-icon-2316421_1280_fot0td.webp" 
                        alt="Family-Centered Approach" 
                        className="about-feature-image"
                      />
                    </div>
                    <div className="about-feature-content">
                      <h4 className="about-feature-title">Family-Centered Approach</h4>
                      <p className="about-feature-text">
                        We understand that health affects the whole family, and we create 
                        personalized care plans that consider your family's unique needs and lifestyle.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
