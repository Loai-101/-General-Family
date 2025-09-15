import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaChild, 
  FaSyringe, 
  FaClipboardCheck,
  FaUsers,
  FaShieldAlt,
  FaMicroscope,
  FaPills,
  FaBookMedical,
  FaAmbulance
} from 'react-icons/fa';
import OptimizedVideo from '../../components/OptimizedVideo';
import './Services.css';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    // Set visible immediately when component mounts
    setIsVisible(true);
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('services');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const openServicePopup = (service) => {
    setSelectedService(service);
  };

  const closeServicePopup = () => {
    setSelectedService(null);
  };

  const services = [
    {
      id: 1,
      name: "General Health Checkup",
      description: "Comprehensive health assessment and personalized wellness planning for all ages",
      doctors: [
        {
          name: "Dr. Sarah Johnson",
          specialty: "Family Medicine Specialist",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216185/d206ac53273ccf64b50c776db6d333692fe4a0e0-1920x1280_lqh5zq.jpg"
        }
      ],
      icon: <FaClipboardCheck />,
      features: ["Complete Physical Exam", "Health Risk Assessment", "Preventive Care Planning", "Follow-up Care"]
    },
    {
      id: 2,
      name: "Pediatric Care",
      description: "Specialized healthcare for children from infancy through adolescence",
      doctors: [
        {
          name: "Dr. Lisa Park",
          specialty: "Geriatric Medicine",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216187/Signs-Good-Dentist_zmorau.jpg"
        }
      ],
      icon: <FaChild />,
      features: ["Well-Child Visits", "Child-Friendly Environment", "Family-Centered Care", "Growth Monitoring"]
    },
    {
      id: 3,
      name: "Family Medicine",
      description: "Comprehensive healthcare for the entire family across all life stages",
      doctors: [
        {
          name: "Dr. Michael Chen",
          specialty: "Pediatric Specialist",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756215713/898905_gdo9db.jpg"
        }
      ],
      icon: <FaUsers />,
      features: ["Multi-Generational Care", "Continuity of Care", "Family Health Planning", "Preventive Medicine"]
    },
    {
      id: 4,
      name: "Preventive Care",
      description: "Comprehensive disease prevention and wellness management",
      doctors: [
        {
          name: "Dr. Amanda Foster",
          specialty: "Preventive Medicine",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216190/vsm_1277540215_k6i0jh.jpg"
        }
      ],
      icon: <FaShieldAlt />,
      features: ["Health Screenings", "Lifestyle Counseling", "Nutrition Guidance", "Wellness Programs"]
    },
    {
      id: 5,
      name: "Health Screenings",
      description: "Advanced diagnostic testing and health monitoring services",
      doctors: [
        {
          name: "Dr. Robert Wilson",
          specialty: "Emergency Medicine",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216191/How-Often-Should-I-See-the-Dentist-scaled_etmpkb.jpg"
        }
      ],
      icon: <FaMicroscope />,
      features: ["Blood Tests", "Imaging Services", "Cardiovascular Screening", "Cancer Screening"]
    },
    {
      id: 6,
      name: "Chronic Disease Management",
      description: "Comprehensive care for ongoing health conditions and diseases",
      doctors: [
        {
          name: "Dr. Sarah Johnson",
          specialty: "Family Medicine Specialist",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216185/d206ac53273ccf64b50c776db6d333692fe4a0e0-1920x1280_lqh5zq.jpg"
        }
      ],
      icon: <FaPills />,
      features: ["Diabetes Management", "Hypertension Care", "Medication Management", "Lifestyle Support"]
    },
    {
      id: 7,
      name: "Vaccinations",
      description: "Immunization services for all ages and travel health",
      doctors: [
        {
          name: "Dr. Emily Rodriguez",
          specialty: "Internal Medicine",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216190/vsm_1277540215_k6i0jh.jpg"
        }
      ],
      icon: <FaSyringe />,
      features: ["Childhood Vaccines", "Adult Immunizations", "Travel Vaccines", "Flu Shots"]
    },
    {
      id: 8,
      name: "Health Education",
      description: "Patient education and wellness programs for better health outcomes",
      doctors: [
        {
          name: "Dr. James Martinez",
          specialty: "Mental Health Counselor",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216183/dental-associate-job-1170x780_ipoxli.jpg"
        }
      ],
      icon: <FaBookMedical />,
      features: ["Health Workshops", "Nutrition Education", "Lifestyle Coaching", "Disease Prevention"]
    },
    {
      id: 9,
      name: "Emergency Medical Care",
      description: "Urgent care services for acute medical conditions and injuries",
      doctors: [
        {
          name: "Dr. David Thompson",
          specialty: "Women's Health Specialist",
          image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756215714/Alex_in_the_surgery_at_Munro_Dental_eawjzy.webp"
        }
      ],
      icon: <FaAmbulance />,
      features: ["Urgent Care", "Minor Injuries", "Acute Illness Treatment", "Emergency Referrals"]
    }
  ];

  return (
    <div className="services-page">
      {/* Hero Section - Outside container for full width */}
      <div className="services-hero">
        {/* Video Background */}
        <div className="services-hero-video-background">
          <OptimizedVideo
            src="https://res.cloudinary.com/dvybb2xnc/video/upload/v1757930621/WhatsApp_Video_2025-09-15_at_13.01.25_59d8d95c_l5ctyf.mp4"
            className="services-hero-video"
            autoPlay={true}
            muted={true}
            loop={true}
            playsInline={true}
          />
          <div className="services-hero-video-overlay"></div>
        </div>
        
        <div className="services-hero-container">
          <div className="services-hero-content">
            <h1 className="services-hero-title">
              Our Services
            </h1>
            <p className="services-hero-description">
              Comprehensive healthcare services provided by our expert team of specialists
            </p>
            <div className="services-hero-buttons">
              <Link to="/contact" className="services-hero-button contact-button">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Moving Services Bar */}
      <div className="moving-services-bar">
        <div className="moving-services-content">
          <span>General Health Checkup</span>
          <span>•</span>
          <span>Family Medicine</span>
          <span>•</span>
          <span>Pediatric Care</span>
          <span>•</span>
          <span>Preventive Care</span>
          <span>•</span>
          <span>Chronic Disease Management</span>
          <span>•</span>
          <span>Emergency Medical Care</span>
          <span>•</span>
          <span>Health Screenings</span>
          <span>•</span>
          <span>Vaccinations</span>
          <span>•</span>
          <span>Health Education</span>
          <span>•</span>
          <span>General Health Checkup</span>
          <span>•</span>
          <span>Family Medicine</span>
          <span>•</span>
          <span>Pediatric Care</span>
          <span>•</span>
          <span>Preventive Care</span>
          <span>•</span>
          <span>Chronic Disease Management</span>
          <span>•</span>
          <span>Emergency Medical Care</span>
          <span>•</span>
          <span>Health Screenings</span>
          <span>•</span>
          <span>Vaccinations</span>
          <span>•</span>
          <span>Health Education</span>
          <span>•</span>
          <span>General Health Checkup</span>
          <span>•</span>
          <span>Family Medicine</span>
          <span>•</span>
          <span>Pediatric Care</span>
          <span>•</span>
          <span>Preventive Care</span>
          <span>•</span>
          <span>Chronic Disease Management</span>
          <span>•</span>
          <span>Emergency Medical Care</span>
          <span>•</span>
          <span>Health Screenings</span>
          <span>•</span>
          <span>Vaccinations</span>
          <span>•</span>
          <span>Health Education</span>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className={`services ${isVisible ? 'services-visible' : ''}`}>
        <div className="services-container">
          
          <div className="services-grid">
            {services.map((service, index) => (
              <div 
                key={service.id}
                className="service-card"
                onClick={() => openServicePopup(service)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="service-icon">
                  {service.iconImage ? (
                    <img 
                      src={service.iconImage} 
                      alt={service.name}
                      className="service-icon-image"
                    />
                  ) : (
                    <span className="service-icon-text">{service.icon}</span>
                  )}
                </div>
                
                <div className="service-content">
                  <h3 className="service-name">{service.name}</h3>
                  <p className="service-description">{service.description}</p>
                  

                  
                  <div className="service-features">
                    <h4 className="features-title">Services Include:</h4>
                    <ul className="features-list">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="feature-item">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button className="service-button">
                    Book Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Doctors Popup */}
      {selectedService && (
        <div className="service-popup-overlay" onClick={closeServicePopup}>
          <div className="service-popup" onClick={(e) => e.stopPropagation()}>
            <button className="service-popup-close-btn" onClick={closeServicePopup}>×</button>
            
            <div className="service-popup-content">
              <div className="service-popup-header">
                <div className="service-popup-icon">
                  {selectedService.iconImage ? (
                    <img 
                      src={selectedService.iconImage} 
                      alt={selectedService.name}
                      className="service-popup-icon-image"
                    />
                  ) : (
                    <span className="service-popup-icon-text">{selectedService.icon}</span>
                  )}
                </div>
                <h3 className="service-popup-name">{selectedService.name}</h3>
                <p className="service-popup-description">{selectedService.description}</p>
              </div>
              
              <div className="service-popup-doctors">
                <h4 className="doctors-title">Doctors who perform this service:</h4>
                <div className="doctors-list">
                  {selectedService.doctors.map((doctor, index) => (
                    <div key={index} className="doctor-item">
                      <div className="doctor-image">
                        <img 
                          src={doctor.image} 
                          alt={doctor.name}
                          className="doctor-avatar"
                        />
                      </div>
                      <div className="doctor-info">
                        <span className="doctor-name">{doctor.name}</span>
                        <span className="doctor-specialty">{doctor.specialty}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="service-popup-features">
                <h4 className="features-title">Services Include:</h4>
                <ul className="features-list">
                  {selectedService.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="feature-item">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
