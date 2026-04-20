import React from 'react';
import FloatingStats from './FloatingStats';

const HeroSection = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-grid-bg"></div>
      <div className="hero-content">
        <div className="hero-left-content">
          <div className="hero-rating-wrapper">
            <div className="rating-content">
              <div className="stars">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="transparent" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
              <span className="rating-text">4.3 ON GOOGLE REVIEWS</span>
            </div>
            <div className="rating-gradient-line"></div>
          </div>
          
          <div className="hero-headline">
            <div className="headline-l1">Transform your body</div>
            <div className="headline-l2">in less than 90 days</div>
          </div>
          
          <p className="hero-description">
            Expert training, personalized nutrition,<br />
            and 100+ premium machines. Build <br />
            strength,lose fat, transform your body.
          </p>
          <div className="hero-btns-group">
            <button className="btn-primary">JOIN NOW</button>
            <button className="btn-secondary">LOCATION</button>
          </div>
        </div>
        
        <div className="hero-center-content">
          <div className="hero-image-card"></div>
          <div className="hero-image-wrapper">
            <img src="/header-img.png" alt="Pinnacle Fitness" className="hero-img" />
            <img src="/header-img.png" alt="" className="hero-img hero-img-blurred" />
          </div>
        </div>

        <div className="hero-right-content">
          <div className="stat-item">
            <div className="stat-number">1,500<span className="stat-plus">+</span></div>
            <div className="stat-label">Active Members</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2<span className="stat-plus">+</span></div>
            <div className="stat-label">Years of Excellence</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">10<span className="stat-plus">+</span></div>
            <div className="stat-label">Expert Trainers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100<span className="stat-plus">+</span></div>
            <div className="stat-label">Success Stories</div> 
          </div>
        </div>
        
        <div className="hero-socials">
          <a href="#instagram" className="social-link" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#facebook" className="social-link" aria-label="Facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.81l.38-4h-4.2V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="#tiktok" className="social-link" aria-label="TikTok">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
          </a>
          <a href="#location" className="social-link" aria-label="Google Maps">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </a>
          <a href="#email" className="social-link" aria-label="Email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          </a>
          <div className="social-gradient-line"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
