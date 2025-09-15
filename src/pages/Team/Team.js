import React, { useState, useEffect } from 'react';
import OptimizedImage from '../../components/OptimizedImage';
import './Team.css';

const Team = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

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

    const element = document.getElementById('team');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Family Medicine Specialist",
      experience: "12 years",
      description: "Dr. Sarah specializes in comprehensive family medicine and preventive care. She is known for her expertise in managing chronic conditions and providing patient-centered care for all ages.",
      skills: ["General Health Checkups", "Chronic Disease Management", "Preventive Care", "Family Medicine", "Health Screenings", "Patient Education"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216185/d206ac53273ccf64b50c776db6d333692fe4a0e0-1920x1280_lqh5zq.jpg"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Pediatric Specialist",
      experience: "15 years",
      description: "Dr. Michael is a dedicated pediatric specialist with expertise in child health, growth monitoring, and family-centered care for infants and children.",
      skills: ["Child Health Checkups", "Growth Monitoring", "Vaccinations", "Developmental Assessment", "Family Counseling", "Preventive Pediatrics"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756215713/898905_gdo9db.jpg"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Internal Medicine",
      experience: "10 years",
      description: "Dr. Emily is passionate about internal medicine and treating complex medical conditions through comprehensive diagnosis and personalized treatment plans.",
      skills: ["Internal Medicine", "Chronic Disease Management", "Diagnostic Procedures", "Health Assessments", "Medication Management", "Preventive Care"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216190/vsm_1277540215_k6i0jh.jpg"
    },
    {
      id: 4,
      name: "Dr. David Thompson",
      specialty: "Women's Health Specialist",
      experience: "18 years",
      description: "Dr. David is a highly skilled women's health specialist providing comprehensive gynecological care and family planning services.",
      skills: ["Gynecological Care", "Family Planning", "Prenatal Care", "Women's Health Screenings", "Reproductive Health", "Wellness Counseling"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756215714/Alex_in_the_surgery_at_Munro_Dental_eawjzy.webp"
    },
    {
      id: 5,
      name: "Dr. Lisa Park",
      specialty: "Geriatric Medicine",
      experience: "8 years",
      description: "Dr. Lisa creates a compassionate environment for elderly patients while providing excellent geriatric care and family support.",
      skills: ["Geriatric Assessment", "Elderly Care", "Family Support", "Chronic Disease Management", "Medication Review", "Quality of Life Care"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216187/Signs-Good-Dentist_zmorau.jpg"
    },
    {
      id: 6,
      name: "Dr. Robert Wilson",
      specialty: "Emergency Medicine",
      experience: "14 years",
      description: "Dr. Robert specializes in emergency medicine and urgent care, providing immediate medical attention and comprehensive emergency assessments.",
      skills: ["Emergency Care", "Urgent Medical Treatment", "Trauma Management", "Acute Care", "Emergency Diagnostics", "Critical Care"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216191/How-Often-Should-I-See-the-Dentist-scaled_etmpkb.jpg"
    },
    {
      id: 7,
      name: "Dr. Amanda Foster",
      specialty: "Preventive Medicine",
      experience: "11 years",
      description: "Dr. Amanda is an expert in preventive medicine and lifestyle counseling, helping patients maintain optimal health through prevention.",
      skills: ["Health Risk Assessment", "Lifestyle Counseling", "Prevention Strategies", "Health Education", "Wellness Programs", "Disease Prevention"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216190/vsm_1277540215_k6i0jh.jpg"
    },
    {
      id: 8,
      name: "Dr. James Martinez",
      specialty: "Mental Health Counselor",
      experience: "16 years",
      description: "Dr. James specializes in mental health counseling and psychological support, helping patients and families cope with health challenges and improve their wellbeing.",
      skills: ["Mental Health Counseling", "Family Therapy", "Stress Management", "Psychological Support", "Crisis Intervention", "Wellness Counseling"],
      image: "https://res.cloudinary.com/dvybb2xnc/image/upload/v1756216183/dental-associate-job-1170x780_ipoxli.jpg"
    }
  ];

  const openPopup = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const closePopup = () => {
    setSelectedDoctor(null);
  };

  return (
    <div className="team-page">
      <section id="team" className={`team ${isVisible ? 'team-visible' : ''}`}>
        <div className="team-container">
          <div className="team-header">
            <h2 className="team-title">Meet Our Team</h2>
            <p className="team-subtitle">
              Experienced medical professionals dedicated to your health and wellbeing
            </p>
          </div>
          
          <div className="team-content">
            <div className="doctors-grid">
              {doctors.map((doctor, index) => (
                <div 
                  key={doctor.id}
                  className="doctor-card"
                  onClick={() => openPopup(doctor)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="doctor-image">
                    {doctor.image.startsWith('http') ? (
                      <OptimizedImage 
                        src={doctor.image} 
                        alt={doctor.name}
                        className="doctor-avatar-image"
                        lazy={true}
                      />
                    ) : (
                      <span className="doctor-avatar">{doctor.image}</span>
                    )}
                  </div>
                  
                  <div className="doctor-info">
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Popup */}
      {selectedDoctor && (
        <div className="doctor-popup-overlay" onClick={closePopup}>
          <div className="doctor-popup" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close-btn" onClick={closePopup}>×</button>
            
            <div className="popup-content">
                             <div className="popup-header">
                 {selectedDoctor.image.startsWith('http') ? (
                   <img 
                     src={selectedDoctor.image} 
                     alt={selectedDoctor.name}
                     className="popup-avatar-image"
                   />
                 ) : (
                   <span className="popup-avatar">{selectedDoctor.image}</span>
                 )}
                 <h3 className="popup-name">{selectedDoctor.name}</h3>
                 <p className="popup-specialty">{selectedDoctor.specialty}</p>
               </div>
              
              <div className="popup-details">
                <div className="popup-experience">
                  <h4>Experience</h4>
                  <p>{selectedDoctor.experience}</p>
                </div>
                
                <div className="popup-description">
                  <h4>About</h4>
                  <p>{selectedDoctor.description}</p>
                </div>
                
                <div className="popup-skills">
                  <h4>Specializations</h4>
                  <div className="skills-grid">
                    {selectedDoctor.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;
